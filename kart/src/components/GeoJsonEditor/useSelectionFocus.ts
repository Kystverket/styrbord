import { useCallback, useEffect, useRef, type RefObject } from "react";
import type * as maplibregl from "maplibre-gl";
import type { Feature, Geometry, GeoJsonProperties, Position } from "geojson";
import { FOCUS_INNER_COLOR, FOCUS_OUTER_COLOR } from "~/utility/mapColors";
import { SELECT_POINTER_DISTANCE } from "./useTerraDraw";

const SOURCE = "geojson-editor-selection-focus";
const LINE_OUTER = `${SOURCE}-line-outer`;
const LINE_INNER = `${SOURCE}-line-inner`;
const POINT_OUTER = `${SOURCE}-point-outer`;
const POINT_INNER = `${SOURCE}-point-inner`;
const LAYER_IDS = [LINE_OUTER, LINE_INNER, POINT_OUTER, POINT_INNER];

/*
 * Sizes are terra-draw's selected style plus the two-tone focus ring
 * Designsystemet draws on focused controls: white inside, dark blue outside.
 * Lines and outlines are 4 px wide, so they get a 2 px white and a 2 px
 * dark-blue ring. A point (6 px radius) already has a 3 px white outline from
 * terra-draw, which serves as the white ring; only the dark blue is added.
 */
const LINE_INNER_WIDTH = 4 + 2 * 2;
const LINE_OUTER_WIDTH = LINE_INNER_WIDTH + 2 * 2;
const POINT_INNER_RADIUS = 6 + 3;
const POINT_OUTER_RADIUS = POINT_INNER_RADIUS + 2;
/*
 * A drag handle on a line or polygon corner (`selectionPointWidth` 6 +
 * `selectionPointOutlineWidth` 2 in useTerraDraw) is ringed the same way: its
 * own white outline is the white ring, and the dark blue goes outside it.
 */
const VERTEX_INNER_RADIUS = 6 + 2;
const VERTEX_OUTER_RADIUS = VERTEX_INNER_RADIUS + 2;
/** Same reach as terra-draw's, so the ringed corner is the one being dragged. */
const VERTEX_HIT_TOLERANCE = SELECT_POINTER_DISTANCE;

/** Marks the corner feature, so the point layers can size its ring. */
const VERTEX_PROP = "focusVertex";
const isVertex: maplibregl.ExpressionSpecification = [
  "boolean",
  ["get", VERTEX_PROP],
  false,
];

type SelectedFeature = Feature<Geometry, GeoJsonProperties>;

interface ActiveVertex {
  featureId: SelectedFeature["id"];
  index: number;
}

/**
 * The corners of a line or polygon a user can drag. A polygon ring repeats its
 * first corner at the end; that duplicate is left out so indexes match the
 * handles on screen. Only the outer ring has handles.
 */
function vertices(feature: SelectedFeature): Position[] {
  const g = feature.geometry;
  if (g.type === "LineString") return g.coordinates;
  if (g.type === "Polygon") return g.coordinates[0]?.slice(0, -1) ?? [];
  return [];
}

/** First terra-draw layer, so the ring is drawn underneath the feature itself. */
function findTerraDrawLayerId(map: maplibregl.Map): string | undefined {
  return map.getStyle().layers.find((l) => l.id.startsWith("td-"))?.id;
}

interface UseSelectionFocusOptions {
  mapRef: RefObject<maplibregl.Map | null>;
  mapReady: boolean;
  mapVersion: number;
}

/**
 * Draws a focus ring under the features selected in the editor, so it is
 * clear which one the toolbar's delete button and the drag handles act on,
 * and around the corner of a selected line or polygon that was last pressed.
 *
 * Returns the function to call with the selected features. It writes straight
 * to the map source, without React state, because it is called on every
 * pointer move while a selected feature is dragged or reshaped.
 */
export function useSelectionFocus({
  mapRef,
  mapReady,
  mapVersion,
}: UseSelectionFocusOptions): (
  features: Feature<Geometry, GeoJsonProperties>[],
) => void {
  // Kept so the ring can be redrawn after the layers are rebuilt (mapVersion).
  const featuresRef = useRef<SelectedFeature[]>([]);
  // The corner last pressed on a selected line or polygon. terra-draw has no
  // notion of a selected corner, so this is tracked here.
  const vertexRef = useRef<ActiveVertex | null>(null);

  const buildData = useCallback((): GeoJSON.FeatureCollection => {
    const features: SelectedFeature[] = [...featuresRef.current];
    const vertex = vertexRef.current;
    if (vertex) {
      const owner = featuresRef.current.find((f) => f.id === vertex.featureId);
      const position = owner ? vertices(owner)[vertex.index] : undefined;
      if (position) {
        features.push({
          type: "Feature",
          geometry: { type: "Point", coordinates: position },
          properties: { [VERTEX_PROP]: true },
        });
      } else {
        vertexRef.current = null;
      }
    }
    return { type: "FeatureCollection", features };
  }, []);

  const render = useCallback(() => {
    const src = mapRef.current?.getSource(SOURCE) as
      | maplibregl.GeoJSONSource
      | undefined;
    src?.setData(buildData());
  }, [mapRef, buildData]);

  const setFocus = useCallback(
    (features: SelectedFeature[]) => {
      featuresRef.current = features;
      render();
    },
    [render],
  );

  // Track which corner was pressed. `mousedown` rather than `click`, so the
  // ring is there as soon as a corner is grabbed for dragging.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const onMouseDown = (e: maplibregl.MapMouseEvent) => {
      const previous = vertexRef.current;
      vertexRef.current = null;

      // A right-click deletes the corner in terra-draw, so it never becomes active.
      if (e.originalEvent.button === 0) {
        let best = VERTEX_HIT_TOLERANCE;
        for (const feature of featuresRef.current) {
          vertices(feature).forEach((position, index) => {
            const p = map.project(position as [number, number]);
            const d = Math.hypot(p.x - e.point.x, p.y - e.point.y);
            if (d <= best) {
              best = d;
              vertexRef.current = { featureId: feature.id, index };
            }
          });
        }
      }

      if (previous !== vertexRef.current) render();
    };

    map.on("mousedown", onMouseDown);
    return () => {
      map.off("mousedown", onMouseDown);
    };
  }, [mapRef, mapReady, mapVersion, render]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const addLayers = () => {
      try {
        if (!map.getSource(SOURCE)) {
          map.addSource(SOURCE, {
            type: "geojson",
            data: buildData(),
          });
        }
        const beforeId = findTerraDrawLayerId(map);
        const lineFilter: maplibregl.FilterSpecification = [
          "in",
          ["geometry-type"],
          ["literal", ["LineString", "Polygon"]],
        ];
        const pointFilter: maplibregl.FilterSpecification = [
          "==",
          ["geometry-type"],
          "Point",
        ];
        const lineLayout: maplibregl.LineLayerSpecification["layout"] = {
          "line-join": "round",
          "line-cap": "round",
        };

        if (!map.getLayer(LINE_OUTER)) {
          map.addLayer(
            {
              id: LINE_OUTER,
              type: "line",
              source: SOURCE,
              filter: lineFilter,
              layout: lineLayout,
              paint: {
                "line-color": FOCUS_OUTER_COLOR,
                "line-width": LINE_OUTER_WIDTH,
              },
            },
            beforeId,
          );
        }
        if (!map.getLayer(LINE_INNER)) {
          map.addLayer(
            {
              id: LINE_INNER,
              type: "line",
              source: SOURCE,
              filter: lineFilter,
              layout: lineLayout,
              paint: {
                "line-color": FOCUS_INNER_COLOR,
                "line-width": LINE_INNER_WIDTH,
              },
            },
            beforeId,
          );
        }
        if (!map.getLayer(POINT_OUTER)) {
          map.addLayer(
            {
              id: POINT_OUTER,
              type: "circle",
              source: SOURCE,
              filter: pointFilter,
              paint: {
                "circle-color": FOCUS_OUTER_COLOR,
                "circle-radius": [
                  "case",
                  isVertex,
                  VERTEX_OUTER_RADIUS,
                  POINT_OUTER_RADIUS,
                ],
              },
            },
            beforeId,
          );
        }
        if (!map.getLayer(POINT_INNER)) {
          map.addLayer(
            {
              id: POINT_INNER,
              type: "circle",
              source: SOURCE,
              filter: pointFilter,
              paint: {
                "circle-color": FOCUS_INNER_COLOR,
                "circle-radius": [
                  "case",
                  isVertex,
                  VERTEX_INNER_RADIUS,
                  POINT_INNER_RADIUS,
                ],
              },
            },
            beforeId,
          );
        }
      } catch {
        // map may already be destroyed
      }
    };

    if (map.isStyleLoaded()) {
      addLayers();
    } else {
      map.once("load", addLayers);
    }

    return () => {
      map.off("load", addLayers);
      try {
        for (const id of LAYER_IDS) {
          if (map.getLayer(id)) map.removeLayer(id);
        }
        if (map.getSource(SOURCE)) map.removeSource(SOURCE);
      } catch {
        // map may already be destroyed
      }
    };
  }, [mapRef, mapReady, mapVersion, buildData]);

  return setFocus;
}
