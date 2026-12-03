"use client";

import {
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  useRef,
} from "react";
import type { GeoJSONSource, SourceSpecification } from "maplibre-gl";
import type * as maplibregl from "maplibre-gl";
import type {
  Feature,
  FeatureCollection,
  Geometry,
  GeoJsonProperties,
} from "geojson";

import styles from "~/components/shared/MapPicker.module.css";
import type { GeoJsonStyle, GeoJsonViewerProps } from "./GeoJsonViewer.types";
import { computeBounds } from "~/utility/geojson";
import { useMaplibreMap } from "~/hooks/useMaplibreMap";
import { whenLoaded } from "~/utility/whenLoaded";
import { CustomLayersContext } from "~/utility/customLayersContext";
import type { LayerDefinition } from "~/utility/layers.types";
import {
  useFeatureInteraction,
  type InteractiveFeature,
} from "~/hooks/useFeatureInteraction";
import { useWmsFeatureInfo } from "~/hooks/useWmsFeatureInfo";
import type { Coordinate } from "~/utility/types";
import { LABEL_HALO_COLOR, LABEL_TEXT_COLOR } from "~/utility/mapColors";
import {
  DEFAULT_STYLE,
  FILL_LAYER,
  LINE_LAYER,
  POINT_LAYER,
  POINT_STROKE_LAYER,
  SOURCE_ID,
  INTERACTIVE_LAYERS,
  LABEL_LAYER,
  ALL_LAYERS,
  HIGHLIGHT_LAYERS,
  removeLayers,
  toFeatureCollection,
  addHighlightLayers,
  updateHoverHighlight,
  updateSelectionHighlight,
  addStyledLayers,
} from "./GeoJsonViewer.utils";
import { LayerToggle } from "../LayerToggle/LayerToggle";
import { BaseLayerPicker } from "../BaseLayerPicker/BaseLayerPicker";
import type { LayerToggleExtraLayer } from "../LayerToggle/LayerToggle.types";
import { GeoJsonViewerHoverPopup } from "./GeoJsonViewerHoverPopup";
import { GeoJsonViewerFitBoundsControl } from "./GeoJsonViewerFitBoundsControl";
import { MapCenterAction } from "../shared/MapCenterAction";
import { SkipMapLink } from "../shared/SkipMapLink";

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const LABEL_SOURCE = "geojson-viewer-labels";

const EMPTY_FC: FeatureCollection = { type: "FeatureCollection", features: [] };

/** GeoJSON a custom layer loads from `url`, as MapLibre fetched it. */
interface LoadedUrlData {
  url: string;
  data: GeoJSON.GeoJSON;
}

/** The GeoJSON sources of `def` that load their data from a URL. */
function urlSourcesOf(def: LayerDefinition): { srcId: string; url: string }[] {
  return Object.entries(def.sources).flatMap(([srcId, src]) =>
    src.type === "geojson" && typeof src.data === "string"
      ? [{ srcId, url: src.data }]
      : [],
  );
}

/** Whether `loaded` holds the data of `srcId` for its current `url`. */
function isUrlLoaded(
  loaded: Record<string, LoadedUrlData>,
  { srcId, url }: { srcId: string; url: string },
): boolean {
  return loaded[srcId]?.url === url;
}

/**
 * The GeoJSON behind a custom layer's source: its inline data, or for a URL
 * source what `loaded` holds for that URL. `undefined` for anything else.
 */
function sourceGeoJson(
  srcId: string,
  source: SourceSpecification,
  loaded: Record<string, LoadedUrlData>,
): GeoJSON.GeoJSON | undefined {
  if (source.type !== "geojson") return undefined;
  if (typeof source.data !== "string") return source.data as GeoJSON.GeoJSON;
  return isUrlLoaded(loaded, { srcId, url: source.data })
    ? loaded[srcId].data
    : undefined;
}

/**
 * `fc` plus the features of every given custom layer's GeoJSON source. A
 * URL source adds nothing until it has loaded.
 */
function visibleFeatures(
  fc: FeatureCollection,
  layers: LayerDefinition[],
  loaded: Record<string, LoadedUrlData>,
): FeatureCollection {
  const extra: Feature[] = [];
  for (const layer of layers) {
    for (const [srcId, source] of Object.entries(layer.sources)) {
      const sourceData = sourceGeoJson(srcId, source, loaded);
      if (!sourceData) continue;
      if (sourceData.type === "FeatureCollection") {
        // Not push(...features): a large collection exceeds the argument limit.
        for (const feature of sourceData.features) extra.push(feature);
      } else if (sourceData.type === "Feature") {
        extra.push(sourceData);
      }
    }
  }
  if (extra.length === 0) return fc;
  return { ...fc, features: [...fc.features, ...extra] };
}

/** Stable default for the `getLabel` prop — avoids a new function reference on every render. */
const DEFAULT_GET_LABEL = (feature: Feature<Geometry, GeoJsonProperties>) =>
  feature.properties?.nummer ? `#${feature.properties.nummer}` : undefined;

/**
 * GeoJsonViewer — display GeoJSON data on an interactive Kartverket map.
 *
 * Renders Point, LineString, Polygon (and their Multi-variants) using
 * MapLibre GL layers. The map auto-fits to the data bounds by default.
 *
 * Supports feature hover (with customizable content per type) and selection
 * (single or multi-select with Ctrl/Cmd).
 */
export function GeoJsonViewer({
  data,
  fitBounds = true,
  fitBoundsPadding = 40,
  geoJsonStyle: styleProp,
  dataLayer,
  showLayerToggle = true,
  showBaseLayerPicker = showLayerToggle,
  showFitBoundsControl = true,
  height,
  className,
  disabled,
  hoverable = true,
  selectable = true,
  onHover,
  onSelect,
  hoverContent,
  onCoordinateClick,
  showCenterAction,
  showZoomControls,
  showFullscreenControl,
  getLabel = DEFAULT_GET_LABEL,
}: GeoJsonViewerProps) {
  const layerStyle = useMemo<Required<GeoJsonStyle>>(
    () => ({ ...DEFAULT_STYLE, ...styleProp }),
    [styleProp],
  );

  // Strip foreign members and normalise to FeatureCollection
  const fc = useMemo(() => toFeatureCollection(data), [data]);

  // Visibility of `data`, switchable from the layer menu. Without `dataLayer`
  // there is no switch, so `data` is always shown.
  const [dataVisible, setDataVisible] = useState(
    dataLayer?.defaultVisible ?? true,
  );
  const dataShown = !dataLayer || dataVisible;

  // "Fit to data" covers whatever is switched on: `data` and the visible
  // custom layers.
  const { layers: customLayers, visibleLayerIds: visibleCustomIds } =
    useContext(CustomLayersContext);
  // Custom layers given a URL: their data, by source id, once loaded.
  const [loadedUrlData, setLoadedUrlData] = useState<
    Record<string, LoadedUrlData>
  >({});
  const boundsFc = useMemo(
    () =>
      visibleFeatures(
        dataShown ? fc : EMPTY_FC,
        customLayers.filter((def) => visibleCustomIds.has(def.id)),
        loadedUrlData,
      ),
    [fc, dataShown, customLayers, visibleCustomIds, loadedUrlData],
  );
  // Read in the setup effect without re-running it on every layer change.
  const boundsFcRef = useRef(boundsFc);
  boundsFcRef.current = boundsFc;
  // Visible custom layers whose data comes from a URL not loaded yet — the
  // automatic fit can't cover them, so it is finished once they load.
  const unloadedUrlSources = useMemo(
    () =>
      customLayers
        .filter((def) => visibleCustomIds.has(def.id))
        .flatMap(urlSourcesOf)
        .filter((s) => !isUrlLoaded(loadedUrlData, s)),
    [customLayers, visibleCustomIds, loadedUrlData],
  );
  const unloadedUrlSourcesRef = useRef(unloadedUrlSources);
  unloadedUrlSourcesRef.current = unloadedUrlSources;
  // Set when the last automatic fit was missing URL data: fit again once
  // `unloadedUrlSources` is empty, unless the user has moved the map since.
  const pendingUrlFitRef = useRef(false);

  // Track whether layers are ready for interaction
  const [layersReady, setLayersReady] = useState(false);

  // Hover popup: pinned to the map coordinate the pointer entered the
  // feature at, so it stays on the feature while panning and zooming.
  const [hoverAnchor, setHoverAnchor] = useState<maplibregl.LngLat | null>(
    null,
  );

  // ----- Coordinate click → WMS feature info -----
  const [clickedCoordinate, setClickedCoordinate] = useState<Coordinate | null>(
    null,
  );

  const handleMapClick = useCallback(
    (coord: Coordinate) => {
      if (onCoordinateClick) {
        setClickedCoordinate(coord);
      }
    },
    [onCoordinateClick],
  );

  const { mapContainerRef, mapRef, mapReady, mapVersion } = useMaplibreMap({
    disabled,
    height,
    onMapClick: onCoordinateClick ? handleMapClick : undefined,
    showZoomControls,
    showFullscreenControl,
  });

  const onCoordinateClickRef = useRef(onCoordinateClick);
  onCoordinateClickRef.current = onCoordinateClick;

  const { result: featureInfoResult } = useWmsFeatureInfo({
    mapRef,
    coordinate: clickedCoordinate,
    enabled: !!onCoordinateClick,
  });

  useEffect(() => {
    if (featureInfoResult) {
      onCoordinateClickRef.current?.(featureInfoResult);
    }
  }, [featureInfoResult]);

  // ----- Data of custom layers given a URL, for "fit to data" -----
  // Which URL each source was last read for, so the frequent `sourcedata`
  // events don't read the same data again.
  const urlReadsRef = useRef(new Map<string, string>());
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const urlSources = customLayers.flatMap(urlSourcesOf);
    if (urlSources.length === 0) return;

    let cancelled = false;
    const read = () => {
      for (const { srcId, url } of urlSources) {
        if (urlReadsRef.current.get(srcId) === url) continue;
        const source = map.getSource(srcId);
        if (source?.type !== "geojson" || !map.isSourceLoaded(srcId)) continue;
        urlReadsRef.current.set(srcId, url);
        (source as GeoJSONSource)
          .getData()
          .then((loaded) => {
            if (cancelled) return;
            setLoadedUrlData((prev) => ({
              ...prev,
              [srcId]: { url, data: loaded },
            }));
          })
          .catch(() => {
            // Read again on the next `sourcedata`.
            urlReadsRef.current.delete(srcId);
          });
      }
    };

    read();
    map.on("sourcedata", read);
    return () => {
      cancelled = true;
      map.off("sourcedata", read);
      // A read cut short by `cancelled` must be allowed to run again.
      urlReadsRef.current.clear();
    };
  }, [mapRef, mapReady, mapVersion, customLayers]);

  // ----- Automatic fit -----
  const fitToData = useCallback(
    (map: maplibregl.Map) => {
      const bounds = computeBounds(boundsFcRef.current);
      if (bounds) {
        map.fitBounds(bounds, {
          padding: fitBoundsPadding,
          maxZoom: 16,
          duration: 300,
        });
      }
    },
    [fitBoundsPadding],
  );

  // Finish a fit that was missing URL data once it has loaded. A layer
  // switched on later doesn't set the fit pending, so it never refits.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pendingUrlFitRef.current) return;
    if (unloadedUrlSources.length > 0) return;
    pendingUrlFitRef.current = false;
    fitToData(map);
  }, [mapRef, unloadedUrlSources, fitToData]);

  // Moving the map by hand cancels a pending fit — it would undo the move.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const cancel = (e: maplibregl.MapLibreEvent<unknown>) => {
      if (e.originalEvent) pendingUrlFitRef.current = false;
    };
    map.on("movestart", cancel);
    return () => {
      map.off("movestart", cancel);
    };
  }, [mapRef, mapReady, mapVersion]);

  // ----- Feature interaction hook -----
  const handleHover = useCallback(
    (
      feature: InteractiveFeature | null,
      event: maplibregl.MapMouseEvent | null,
    ) => {
      onHover?.(feature, event);

      // Update hover highlight
      const map = mapRef.current;
      if (map && layersReady) {
        // The highlight layers only cover `data`, not custom layers.
        const featureId =
          feature?.source === SOURCE_ID ? (feature.id ?? null) : null;
        updateHoverHighlight(map, featureId);
      }

      setHoverAnchor(event && feature ? event.lngLat : null);
    },
    [onHover, mapRef, layersReady],
  );

  const handleSelect = useCallback(
    (features: InteractiveFeature[] | null) => {
      onSelect?.(features);

      // Update selection highlight
      const map = mapRef.current;
      if (map && layersReady) {
        const featureIds =
          features
            ?.filter((f) => f.source === SOURCE_ID)
            .map((f) => f.id)
            .filter((id): id is string | number => id !== undefined) ?? [];
        updateSelectionHighlight(map, featureIds);
      }
    },
    [onSelect, mapRef, layersReady],
  );

  // Hover and select reach `data` and the visible GeoJSON layers from
  // `<CustomLayersProvider>`.
  const interactiveLayerIds = useMemo(
    () => [
      ...customLayers
        .filter(
          (def) =>
            visibleCustomIds.has(def.id) &&
            Object.values(def.sources).some((src) => src.type === "geojson"),
        )
        .flatMap((def) => def.layers.map((l) => l.id)),
      ...(dataShown ? INTERACTIVE_LAYERS : []),
    ],
    [customLayers, visibleCustomIds, dataShown],
  );

  const { hoveredFeature } = useFeatureInteraction({
    mapRef,
    layerIds: interactiveLayerIds,
    sourceId: SOURCE_ID,
    enabled: layersReady && !disabled,
    hoverable,
    selectable,
    onHover: handleHover,
    onSelect: handleSelect,
  });

  // ----- Single effect: add / update GeoJSON source + layers -----
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const setup = () => {
      try {
        // Add or update the GeoJSON source
        const existingSource = map.getSource(SOURCE_ID);
        if (existingSource) {
          (existingSource as GeoJSONSource).setData(fc);
        } else {
          map.addSource(SOURCE_ID, { type: "geojson", data: fc });
        }

        // Add layers (idempotent — skipped if they already exist).
        addStyledLayers(
          map,
          SOURCE_ID,
          {
            fill: FILL_LAYER,
            line: LINE_LAYER,
            pointStroke: POINT_STROKE_LAYER,
            point: POINT_LAYER,
          },
          layerStyle,
        );

        // Add highlight layers for hover and selection effects
        addHighlightLayers(map, layerStyle);

        // Mark layers as ready for interaction
        setLayersReady(true);

        // Fit bounds
        if (fitBounds) {
          fitToData(map);
          pendingUrlFitRef.current = unloadedUrlSourcesRef.current.length > 0;
        }

        // Force re-layout + repaint to ensure vector layers composite
        // on top of the raster base tiles.
        map.resize();
        map.triggerRepaint();
      } catch {
        // map may already be destroyed
      }
    };

    // Run setup once the map has loaded. The base layer is baked into the
    // initial style by useMaplibreMap so there is no ordering race.
    const cancelSetup = whenLoaded(map, setup);

    return () => {
      cancelSetup();
      setLayersReady(false);
      removeLayers(map);
    };
  }, [fc, mapVersion]);

  // ----- Feature labels -----
  // Renders a symbol layer with labels computed via getLabel().
  // Uses a dedicated GeoJSON source so label text can be computed dynamically.
  const getLabelRef = useRef(getLabel);
  getLabelRef.current = getLabel;

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const ensureLayer = () => {
      if (!map.getSource(LABEL_SOURCE)) {
        map.addSource(LABEL_SOURCE, {
          type: "geojson",
          data: { type: "FeatureCollection", features: [] },
        });
      }
      if (!map.getLayer(LABEL_LAYER)) {
        map.addLayer({
          id: LABEL_LAYER,
          type: "symbol",
          source: LABEL_SOURCE,
          layout: {
            "text-field": ["get", "_label"],
            "text-size": 16,
            "text-anchor": "left",
            "text-offset": [1.2, 0],
            "text-allow-overlap": true,
            "text-optional": false,
          },
          paint: {
            "text-color": LABEL_TEXT_COLOR,
            "text-halo-color": LABEL_HALO_COLOR,
            "text-halo-width": 2,
          },
        });
      }
    };

    const cancelEnsureLayer = whenLoaded(map, ensureLayer);

    return () => {
      cancelEnsureLayer();
      try {
        if (map.getLayer(LABEL_LAYER)) map.removeLayer(LABEL_LAYER);
        if (map.getSource(LABEL_SOURCE)) map.removeSource(LABEL_SOURCE);
      } catch {
        // map may already be destroyed
      }
    };
  }, [mapVersion]);

  // Update label data whenever fc or getLabel changes.
  useEffect(() => {
    const map = mapRef.current;
    const currentGetLabel = getLabelRef.current;
    if (!map || !mapReady || !currentGetLabel) return;

    const labelledFc: FeatureCollection =
      fc && fc.features.length > 0
        ? {
            type: "FeatureCollection",
            features: fc.features.map((feature) => ({
              ...feature,
              properties: {
                ...feature.properties,
                _label: currentGetLabel(feature) ?? "",
              },
            })),
          }
        : { type: "FeatureCollection", features: [] };

    const updateData = () => {
      const src = map.getSource(LABEL_SOURCE) as maplibregl.GeoJSONSource;
      if (src) {
        src.setData(labelledFc as GeoJSON.FeatureCollection);
      }
    };

    return whenLoaded(map, updateData);
  }, [mapVersion, fc]);

  // ----- Show / hide `data` from the layer menu -----
  // `fc` and `mapVersion` are deps because the effects above re-add the
  // layers visible when they change; this one runs after them.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !layersReady) return;
    const visibility = dataShown ? "visible" : "none";
    for (const id of [...ALL_LAYERS, ...HIGHLIGHT_LAYERS, LABEL_LAYER]) {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", visibility);
    }
  }, [dataShown, layersReady, mapReady, mapVersion, fc]);

  const extraLayers = useMemo<LayerToggleExtraLayer[] | undefined>(
    () =>
      dataLayer && [
        {
          id: SOURCE_ID,
          label: dataLayer.label,
          description: dataLayer.description,
          category: dataLayer.category,
          legend: {
            fillColor: layerStyle.fillColor,
            fillOpacity: layerStyle.fillOpacity,
            lineColor: layerStyle.lineColor,
          },
          visible: dataVisible,
          onToggle: () => setDataVisible((v) => !v),
        },
      ],
    [dataLayer, layerStyle, dataVisible],
  );

  return (
    <div
      ref={mapContainerRef}
      className={[styles.mapContainer, className].filter(Boolean).join(" ")}
    >
      {!disabled && <SkipMapLink />}
      {showLayerToggle && (
        <LayerToggle extraLayers={extraLayers} showBaseLayers={false} />
      )}
      {showBaseLayerPicker && <BaseLayerPicker />}
      {showFitBoundsControl && !disabled && (
        <GeoJsonViewerFitBoundsControl
          mapRef={mapRef}
          mapVersion={mapVersion}
          fc={boundsFc}
          padding={fitBoundsPadding}
        />
      )}
      {!disabled && (
        <MapCenterAction mapRef={mapRef} visible={showCenterAction} />
      )}
      {hoverable && (
        <GeoJsonViewerHoverPopup
          feature={hoverAnchor ? hoveredFeature : null}
          anchor={
            hoverAnchor && mapRef.current
              ? { map: mapRef.current, lngLat: hoverAnchor }
              : undefined
          }
          hoverContent={hoverContent}
        />
      )}
    </div>
  );
}

export default GeoJsonViewer;
