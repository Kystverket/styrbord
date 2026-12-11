import { useCallback, useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import type { Map as MaplibreMap } from "maplibre-gl";
import type {
  FeatureCollection,
  Feature,
  Geometry,
  GeoJsonProperties,
} from "geojson";
import {
  TerraDraw,
  TerraDrawPointMode,
  TerraDrawLineStringMode,
  TerraDrawPolygonMode,
  TerraDrawRectangleMode,
  TerraDrawSelectMode,
  TerraDrawRenderMode,
  type GeoJSONStoreFeatures,
} from "terra-draw";
import { TerraDrawMapLibreGLAdapter } from "terra-draw-maplibre-gl-adapter";

import type { DrawMode } from "./GeoJsonEditor.types";
import { toFeatureCollection } from "../GeoJsonViewer/GeoJsonViewer.utils";
import {
  DRAW_COLOR,
  DRAW_CONTRAST_COLOR,
  DRAW_FILL_OPACITY,
  DRAW_MIDPOINT_COLOR,
  DRAW_SELECTION_POINT_COLOR,
} from "~/utility/mapColors";

/**
 * How close (px) a press must be to a feature, corner or midpoint to hit it
 * in select mode. terra-draw's default is 40, which is far wider than what is
 * drawn: zoomed out, a press on a point next to a selected line grabbed the
 * line instead, although hovering the point showed its tooltip. 12 px around
 * the centre still gives a 24 px target.
 */
export const SELECT_POINTER_DISTANCE = 12;

/** Drawing modes that terra-draw handles natively. */
type TerraDrawableMode = Exclude<DrawMode, "directional-point">;

/**
 * Map a GeoJSON geometry type to the corresponding terra-draw drawing mode.
 * A polygon goes to `'polygon'`, or to `'rectangle'` when only that is
 * registered, so it can still be selected and edited. Falls back to
 * `'static'` for unsupported geometry types or when no mode is registered.
 */
function getModeForGeometry(
  geometry: Geometry,
  registeredModes: TerraDrawableMode[],
): string {
  let mode: TerraDrawableMode | undefined;
  switch (geometry.type) {
    case "Point":
    case "MultiPoint":
      mode = "point";
      break;
    case "LineString":
    case "MultiLineString":
      mode = "linestring";
      break;
    case "Polygon":
    case "MultiPolygon":
      mode =
        !registeredModes.includes("polygon") &&
        registeredModes.includes("rectangle")
          ? "rectangle"
          : "polygon";
      break;
  }
  return mode && registeredModes.includes(mode) ? mode : "static";
}

type AnyTerraDrawMode =
  | TerraDrawPointMode
  | TerraDrawLineStringMode
  | TerraDrawPolygonMode
  | TerraDrawRectangleMode
  | TerraDrawSelectMode
  | TerraDrawRenderMode;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface UseTerraDrawOptions {
  mapRef: MutableRefObject<MaplibreMap | null>;
  /** Increments each time the map is (re)created. `0` means no map yet. */
  mapVersion: number;
  modes: TerraDrawableMode[];
  editable: boolean;
  deletable: boolean;
  disabled: boolean;
  /** When true, only one feature is allowed — new features replace existing ones. */
  singleFeature?: boolean;
  onChange?: (data: FeatureCollection) => void;
  /**
   * Called when selection changes (features selected or deselected).
   * Receives array of selected features, or null when selection is cleared.
   */
  onSelect?: (features: Feature<Geometry, GeoJsonProperties>[] | null) => void;
  /**
   * @internal Called with the selected features whenever they change —
   * selected, deselected, deleted, or dragged/reshaped. Fires on every
   * pointer move while dragging, so it must not set React state.
   */
  onSelectionShapeChange?: (
    features: Feature<Geometry, GeoJsonProperties>[],
  ) => void;
}

export interface UseTerraDrawResult {
  activeMode: string;
  setActiveMode: (mode: string) => void;
  deleteSelected: () => void;
  hasSelection: boolean;
  /** Currently selected features. */
  selectedFeatures: Feature<Geometry, GeoJsonProperties>[];
  /** Get the current snapshot of all features. */
  getSnapshot: () => Feature<Geometry, GeoJsonProperties>[];
  /** True once terra-draw has been initialised and is ready to accept features. */
  isReady: boolean;
  /**
   * True while a line or polygon is being drawn and has enough points to be
   * finished (2 for a line, 3 for a polygon).
   */
  canFinish: boolean;
  /** Finishes the line or polygon being drawn, as Enter would. */
  finishDrawing: () => void;
}

/** Points a drawing needs before it can be finished. */
const MIN_POINTS_TO_FINISH: Record<string, number> = {
  linestring: 2,
  polygon: 3,
};

/**
 * How many points of the feature being drawn are placed, not counting the one
 * that follows the cursor. terra-draw marks that feature `currentlyDrawing`.
 * The polygon mode stores the count as `committedCoordinateCount`; the line
 * mode does not, so there it is the coordinates minus the cursor point.
 */
function getCommittedPointCount(draw: TerraDraw): number {
  const drawing = draw
    .getSnapshot()
    .find((f: GeoJSONStoreFeatures) => f.properties?.currentlyDrawing);
  if (!drawing) return 0;
  const stored = drawing.properties?.committedCoordinateCount;
  if (typeof stored === "number") return stored;
  if (drawing.geometry.type === "LineString") {
    return drawing.geometry.coordinates.length - 1;
  }
  return 0;
}

/** The user features terra-draw currently has selected, as plain GeoJSON. */
function getSelectedFeatures(
  draw: TerraDraw,
): Feature<Geometry, GeoJsonProperties>[] {
  return draw
    .getSnapshot()
    .filter((f: GeoJSONStoreFeatures) => f.properties?.selected === true)
    .map(({ id, geometry, properties }) => ({
      type: "Feature" as const,
      ...(id != null ? { id } : {}),
      geometry,
      properties: { ...properties },
    })) as Feature<Geometry, GeoJsonProperties>[];
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useTerraDraw({
  mapRef,
  mapVersion,
  modes,
  editable,
  deletable,
  disabled,
  singleFeature = false,
  onChange,
  onSelect,
  onSelectionShapeChange,
}: UseTerraDrawOptions): UseTerraDrawResult {
  const drawRef = useRef<TerraDraw | null>(null);
  const [activeMode, setActiveModeState] = useState<string>("static");
  const [hasSelection, setHasSelection] = useState(false);
  const [selectedFeatures, setSelectedFeatures] = useState<
    Feature<Geometry, GeoJsonProperties>[]
  >([]);
  const [isReady, setIsReady] = useState(false);
  const [canFinish, setCanFinish] = useState(false);
  // The line and polygon modes, so finishDrawing can reach them.
  const finishableModesRef = useRef(new Map<string, AnyTerraDrawMode>());
  const initialDataLoaded = useRef(false);

  // Keep onChange ref stable to avoid re-creating terra-draw on every render
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  // Keep onSelect ref stable
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  const onSelectionShapeChangeRef = useRef(onSelectionShapeChange);
  onSelectionShapeChangeRef.current = onSelectionShapeChange;

  // Keep singleFeature in ref for use inside callbacks
  const singleFeatureRef = useRef(singleFeature);
  singleFeatureRef.current = singleFeature;

  // Keep modes in ref so memoised callbacks always see the latest list
  const modesRef = useRef(modes);
  modesRef.current = modes;

  // ---- Emit current snapshot as FeatureCollection ----
  const emitSnapshot = useCallback(() => {
    const draw = drawRef.current;
    if (!draw || !onChangeRef.current) return;

    // Mark as loaded so controlled-value round-trips won't re-add features.
    initialDataLoaded.current = true;

    const snapshot = draw.getSnapshot();
    // Filter out terra-draw internal features (selection midpoints, etc.)
    const userFeatures = snapshot.filter(
      (f: GeoJSONStoreFeatures) => f.properties?.mode !== "select",
    );

    const fc: FeatureCollection = {
      type: "FeatureCollection",
      features: userFeatures.map(({ id, geometry, properties }) => ({
        type: "Feature" as const,
        ...(id != null ? { id } : {}),
        geometry,
        properties: { ...properties },
      })),
    };

    onChangeRef.current(fc);
  }, []);

  // ---- Initialize / tear down terra-draw ----
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapVersion || disabled) return;

    const initDraw = () => {
      if (drawRef.current) return; // already initialised

      const drawModes: AnyTerraDrawMode[] = modes.map((m) => {
        switch (m) {
          case "point":
            return new TerraDrawPointMode({
              styles: {
                pointColor: DRAW_COLOR,
                pointWidth: 6,
                pointOutlineColor: DRAW_CONTRAST_COLOR,
                pointOutlineWidth: 3,
              },
            });
          case "linestring":
            return new TerraDrawLineStringMode({
              styles: {
                lineStringColor: DRAW_COLOR,
                lineStringWidth: 4,
                closingPointColor: DRAW_COLOR,
                closingPointOutlineColor: DRAW_CONTRAST_COLOR,
                closingPointOutlineWidth: 2,
                closingPointWidth: 5,
                snappingPointColor: DRAW_COLOR,
                snappingPointOutlineColor: DRAW_CONTRAST_COLOR,
                snappingPointOutlineWidth: 2,
                snappingPointWidth: 5,
                coordinatePointColor: DRAW_COLOR,
                coordinatePointOutlineColor: DRAW_CONTRAST_COLOR,
                coordinatePointOutlineWidth: 2,
                coordinatePointWidth: 5,
              },
            });
          case "polygon":
            return new TerraDrawPolygonMode({
              styles: {
                fillColor: DRAW_COLOR,
                fillOpacity: DRAW_FILL_OPACITY,
                outlineColor: DRAW_COLOR,
                outlineWidth: 4,
                closingPointColor: DRAW_COLOR,
                closingPointOutlineColor: DRAW_CONTRAST_COLOR,
                closingPointOutlineWidth: 2,
                closingPointWidth: 5,
                snappingPointColor: DRAW_COLOR,
                snappingPointOutlineColor: DRAW_CONTRAST_COLOR,
                snappingPointOutlineWidth: 2,
                snappingPointWidth: 5,
                editedPointColor: DRAW_COLOR,
                editedPointOutlineColor: DRAW_CONTRAST_COLOR,
                editedPointOutlineWidth: 2,
                editedPointWidth: 5,
                coordinatePointColor: DRAW_COLOR,
                coordinatePointOutlineColor: DRAW_CONTRAST_COLOR,
                coordinatePointOutlineWidth: 2,
                coordinatePointWidth: 5,
              },
            });
          case "rectangle":
            return new TerraDrawRectangleMode({
              styles: {
                fillColor: DRAW_COLOR,
                fillOpacity: DRAW_FILL_OPACITY,
                outlineColor: DRAW_COLOR,
                outlineWidth: 4,
              },
            });
        }
      });

      if (editable) {
        drawModes.push(
          new TerraDrawSelectMode({
            pointerDistance: SELECT_POINTER_DISTANCE,
            styles: {
              selectedPointColor: DRAW_COLOR,
              selectedPointWidth: 6,
              selectedPointOutlineColor: DRAW_CONTRAST_COLOR,
              selectedPointOutlineWidth: 3,
              selectedLineStringColor: DRAW_COLOR,
              selectedLineStringWidth: 4,
              selectedPolygonColor: DRAW_COLOR,
              selectedPolygonFillOpacity: DRAW_FILL_OPACITY,
              selectedPolygonOutlineColor: DRAW_COLOR,
              selectedPolygonOutlineWidth: 4,
              selectionPointColor: DRAW_SELECTION_POINT_COLOR,
              selectionPointWidth: 6,
              selectionPointOutlineColor: DRAW_CONTRAST_COLOR,
              selectionPointOutlineWidth: 2,
              midPointColor: DRAW_MIDPOINT_COLOR,
              midPointOutlineColor: DRAW_CONTRAST_COLOR,
              midPointOutlineWidth: 2,
            },
            flags: {
              point: { feature: { draggable: true } },
              linestring: {
                feature: {
                  draggable: true,
                  coordinates: {
                    midpoints: true,
                    draggable: true,
                    deletable: true,
                  },
                },
              },
              polygon: {
                feature: {
                  draggable: true,
                  coordinates: {
                    midpoints: true,
                    draggable: true,
                    deletable: true,
                  },
                },
              },
              // A drawn rectangle is a polygon like any other once drawn: it
              // need not stay rectangular when its corners are edited.
              rectangle: {
                feature: {
                  draggable: true,
                  coordinates: {
                    midpoints: true,
                    draggable: true,
                    deletable: true,
                  },
                },
              },
            },
          }),
        );
      }

      // Static mode for when no drawing tool is active
      drawModes.push(
        new TerraDrawRenderMode({
          modeName: "static",
          styles: {
            pointColor: DRAW_COLOR,
            pointWidth: 6,
            pointOutlineColor: DRAW_CONTRAST_COLOR,
            pointOutlineWidth: 3,
            lineStringColor: DRAW_COLOR,
            lineStringWidth: 4,
            polygonFillColor: DRAW_COLOR,
            polygonFillOpacity: DRAW_FILL_OPACITY,
            polygonOutlineColor: DRAW_COLOR,
            polygonOutlineWidth: 4,
          },
        }),
      );

      finishableModesRef.current = new Map(
        drawModes
          .filter((m) => m.mode in MIN_POINTS_TO_FINISH)
          .map((m) => [m.mode, m]),
      );

      const draw = new TerraDraw({
        adapter: new TerraDrawMapLibreGLAdapter({ map }),
        modes: drawModes,
      });

      draw.start();
      const initialMode =
        singleFeature && modes.length > 0 ? modes[0] : "static";
      draw.setMode(initialMode);
      setActiveModeState(initialMode);

      // Listen for changes — suppress during line/polygon/rectangle drawing
      // so intermediate vertices are not emitted.  The completed geometry
      // is emitted from the "finish" handler instead.
      draw.on("change", () => {
        const currentMode = draw.getMode();
        if (currentMode === "select" && onSelectionShapeChangeRef.current) {
          onSelectionShapeChangeRef.current(getSelectedFeatures(draw));
        }
        if (currentMode === "linestring" || currentMode === "polygon") {
          setCanFinish(
            getCommittedPointCount(draw) >= MIN_POINTS_TO_FINISH[currentMode],
          );
          return;
        }
        // The rectangle changes on every pointer move while drawn and is
        // finished by the second click, so it needs no "Ferdig" button.
        if (currentMode === "rectangle") return;
        emitSnapshot();
      });

      // In single-feature mode, after a feature is completed:
      // 1. Remove all older features so only the newest one remains.
      // 2. Re-activate the drawing mode so the user can immediately
      //    draw a replacement.
      //
      // This is done in the `finish` event (not `change`) because
      // terra-draw creates internal helper features (closing points,
      // snapping points) during drawing that would be incorrectly
      // counted as user features in the `change` handler.
      draw.on("finish", (finishedId) => {
        setCanFinish(false);
        if (singleFeatureRef.current && modes.length > 0) {
          // Defer to let terra-draw complete its internal cleanup first.
          Promise.resolve().then(() => {
            const d = drawRef.current;
            if (!d) return;

            // Remove every user feature except the just-finished one.
            const snap = d.getSnapshot();
            const toRemove = snap
              .filter(
                (f: GeoJSONStoreFeatures) =>
                  f.properties?.mode !== "select" &&
                  !f.properties?.closingPoint &&
                  !f.properties?.snappingPoint &&
                  !f.properties?.coordinatePoint &&
                  f.id !== finishedId,
              )
              .map((f: GeoJSONStoreFeatures) => f.id!);

            if (toRemove.length > 0) {
              try {
                d.removeFeatures(toRemove);
              } catch {
                // Features may have already been removed
              }
            }

            // Emit after cleanup so only the new feature is included.
            emitSnapshot();

            // Re-activate drawing mode so the user can draw another feature.
            const drawingMode = modes[0];
            if (d.getMode() !== drawingMode) {
              d.setMode(drawingMode);
              setActiveModeState(drawingMode);
            }
          });
        } else {
          // Emit the completed feature for line/polygon/rectangle drawings
          // (suppressed in the change handler during drawing).
          emitSnapshot();
        }
      });

      draw.on("select", () => {
        setHasSelection(true);
        const selected = getSelectedFeatures(draw);
        setSelectedFeatures(selected);
        onSelectRef.current?.(selected.length > 0 ? selected : null);
        onSelectionShapeChangeRef.current?.(selected);
      });

      draw.on("deselect", () => {
        setHasSelection(false);
        setSelectedFeatures([]);
        onSelectRef.current?.(null);
        onSelectionShapeChangeRef.current?.([]);
      });

      drawRef.current = draw;
      setIsReady(true);
    };

    // In MapLibre v5+, loadJSON defers style parsing to the next animation
    // frame, so the style may not be ready immediately after map creation.
    // map.getStyle() returns undefined when the style structure hasn't loaded
    // yet (without throwing), so use it as a lightweight readiness check.
    // On subsequent effect runs the style is always loaded, so initDraw()
    // executes immediately.
    let onLoad: (() => void) | null = null;

    if (map.getStyle()) {
      initDraw();
    } else {
      onLoad = () => {
        if (!drawRef.current) initDraw();
      };
      map.once("load", onLoad);
    }

    return () => {
      if (onLoad) {
        map.off("load", onLoad);
      }
      const draw = drawRef.current;
      if (draw) {
        try {
          draw.stop();
        } catch {
          // map may already be destroyed
        }
        drawRef.current = null;
        initialDataLoaded.current = false;
        setIsReady(false);
      }
    };
  }, [
    mapRef,
    mapVersion,
    disabled,
    modes,
    editable,
    singleFeature,
    emitSnapshot,
  ]);

  // ---- Replace all features with new data (clears existing before loading) ----
  const replaceFeatures = useCallback(
    (value: FeatureCollection | undefined) => {
      const draw = drawRef.current;
      if (!draw) return;

      const snapshot = draw.getSnapshot();
      const toRemove = snapshot
        .filter(
          (f: GeoJSONStoreFeatures) =>
            f.properties?.mode !== "select" &&
            !f.properties?.closingPoint &&
            !f.properties?.snappingPoint &&
            !f.properties?.coordinatePoint,
        )
        .map((f: GeoJSONStoreFeatures) => f.id!);

      if (toRemove.length > 0) {
        try {
          draw.removeFeatures(toRemove);
        } catch {
          // features may already be removed
        }
      }

      initialDataLoaded.current = false;

      if (!value || value.features.length === 0) return;

      const fc = toFeatureCollection(value);
      const features = fc.features.map((f) => ({
        ...f,
        properties: {
          ...f.properties,
          mode: getModeForGeometry(f.geometry, modesRef.current),
        },
      })) as GeoJSONStoreFeatures[];

      try {
        draw.addFeatures(features);
        initialDataLoaded.current = true;
      } catch (err) {
        console.error("[GeoJsonEditor] Error replacing features:", err);
      }
    },
    [],
  );

  // ---- Load initial value ----
  const loadInitialData = useCallback(
    (
      value: UseTerraDrawOptions["onChange"] extends undefined
        ? never
        :
            | Parameters<NonNullable<UseTerraDrawOptions["onChange"]>>[0]
            | undefined,
    ) => {
      const draw = drawRef.current;
      if (!draw || !value || initialDataLoaded.current) return;

      const fc = toFeatureCollection(value as FeatureCollection);
      if (fc.features.length === 0) return;

      const features = fc.features.map((f) => ({
        ...f,
        properties: {
          ...f.properties,
          mode: getModeForGeometry(f.geometry, modesRef.current),
        },
      })) as GeoJSONStoreFeatures[];

      try {
        draw.addFeatures(features);
        initialDataLoaded.current = true;
      } catch (err) {
        console.error("[GeoJsonEditor] Error loading initial features:", err);
      }
    },
    [],
  );

  // ---- Set active mode ----
  const setActiveMode = useCallback((mode: string) => {
    const draw = drawRef.current;
    if (!draw) return;

    try {
      draw.setMode(mode);
      setActiveModeState(mode);
      setCanFinish(false);
    } catch (err) {
      console.error("[GeoJsonEditor] Error setting mode:", err);
    }
  }, []);

  // ---- Finish the line or polygon being drawn ----
  // terra-draw has no public finish call; its modes finish on their `finish`
  // key, which is Enter unless `keyEvents` says otherwise (we don't set it).
  const finishDrawing = useCallback(() => {
    const draw = drawRef.current;
    if (!draw) return;
    finishableModesRef.current.get(draw.getMode())?.onKeyUp({
      key: "Enter",
      heldKeys: [],
      preventDefault: () => {},
    });
  }, []);

  // ---- Delete selected features ----
  const deleteSelected = useCallback(() => {
    const draw = drawRef.current;
    if (!draw || !deletable) return;

    const snapshot = draw.getSnapshot();
    const selected = snapshot.filter(
      (f: GeoJSONStoreFeatures) => f.properties?.selected === true,
    );

    if (selected.length > 0) {
      const ids = selected.map((f: GeoJSONStoreFeatures) => f.id!);
      draw.removeFeatures(ids);
      setHasSelection(false);
      setSelectedFeatures([]);
      onSelectRef.current?.(null);
      onSelectionShapeChangeRef.current?.([]);
      emitSnapshot();
    }
  }, [deletable, emitSnapshot]);

  // ---- Get current snapshot of all features ----
  const getSnapshot = useCallback((): Feature<
    Geometry,
    GeoJsonProperties
  >[] => {
    const draw = drawRef.current;
    if (!draw) return [];

    const snapshot = draw.getSnapshot();
    return snapshot
      .filter((f: GeoJSONStoreFeatures) => f.properties?.mode !== "select")
      .map(({ id, geometry, properties }) => ({
        type: "Feature" as const,
        ...(id != null ? { id } : {}),
        geometry,
        properties: { ...properties },
      })) as Feature<Geometry, GeoJsonProperties>[];
  }, []);

  return {
    activeMode,
    setActiveMode,
    deleteSelected,
    hasSelection,
    selectedFeatures,
    getSnapshot,
    isReady,
    canFinish,
    finishDrawing,
    /** @internal — exposed for the component to call after mount */
    loadInitialData,
    /** @internal — replaces all features without remounting the map */
    replaceFeatures,
  } as UseTerraDrawResult & {
    loadInitialData: typeof loadInitialData;
    replaceFeatures: typeof replaceFeatures;
  };
}
