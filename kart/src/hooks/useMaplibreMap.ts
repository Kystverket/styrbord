import { useContext, useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { Coordinate } from "~/utility/types";
import {
  clampLatitude,
  clampLongitude,
  roundToDecimals,
} from "~/utility/coordinate";
import { EMPTY_STYLE } from "~/utility/mapStyle";
import { ViewBoundsContext } from "~/utility/viewBoundsContext";
import { BaseLayersContext } from "~/utility/baseLayersContext";
import { BuiltInLayersContext } from "~/utility/builtInLayersContext";
import { CustomLayersContext } from "~/utility/customLayersContext";
import { WmsCatalogLayersContext } from "~/utility/wmsCatalogLayersContext";
import type {
  BaseLayerDefinition,
  LayerDefinition,
} from "~/utility/layers.types";
import { useTranslation } from "~/translations";
import { trackLoad, whenLoaded } from "~/utility/whenLoaded";
// For the `[data-styrbord-map]` rules, which every map gets.
import "~/components/shared/MapPicker.module.css";
import { enableControlTooltips } from "~/utility/controlTooltips";
import { dismissTooltipsOnTouch } from "~/utility/hideTooltip";
import { ControlStack } from "~/utility/controlStack";

export interface UseMaplibreMapOptions {
  /** Initial coordinate to center the map on. Falls back to context `defaultCenter`. */
  initialCoordinate?: Coordinate | null;
  /** Whether the map is disabled (blocks click events). */
  disabled?: boolean;
  /** Called when the user clicks on the map. Receives the clicked coordinate. */
  onMapClick?: (coord: Coordinate) => void;
  /** Height of the map container. Defaults to `"400px"`. */
  height?: string;
  /** Whether to show the zoom controls. Defaults to `true`. */
  showZoomControls?: boolean;
  /** Whether to show a button that toggles the map in and out of fullscreen. Defaults to `true`. */
  showFullscreenControl?: boolean;
}

/**
 * Manages a MapLibre GL map instance.
 *
 * The map is created lazily — only once the container div enters the viewport.
 * This prevents "Too many active WebGL contexts" warnings when many map
 * components are rendered off-screen simultaneously (e.g. Storybook Docs).
 *
 * Returns refs for the container element and the map, plus a `mapReady` flag
 * that is `true` once the map instance has been created. Callers that set up
 * map event handlers or layers must include `mapReady` in their effect
 * dependency arrays so those effects re-run once the map is available.
 */
export function useMaplibreMap({
  initialCoordinate,
  disabled = false,
  onMapClick,
  height,
  showZoomControls = true,
  showFullscreenControl = true,
}: UseMaplibreMapOptions = {}) {
  const { t } = useTranslation();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  // mapVersion is an incrementing counter: 0 = no map, positive = map instance N.
  // Using a counter (rather than boolean) ensures effects always see a deps change
  // when the map is recreated — React 18 may batch setMapVersion(0)+setMapVersion(N)
  // into a single render, so a boolean would stay `true` and effects would never
  // re-run for the new map instance.
  const mapVersionRef = useRef(0);
  const [mapVersion, setMapVersion] = useState(0);
  const mapReady = mapVersion > 0;
  const { viewBounds, defaultBounds } = useContext(ViewBoundsContext);

  // ----- Layer contexts (all optional — graceful when no provider is present) -----
  const baseCtx = useContext(BaseLayersContext);
  const builtInCtx = useContext(BuiltInLayersContext);
  const customCtx = useContext(CustomLayersContext);
  const wmsCatalogCtx = useContext(WmsCatalogLayersContext);

  // Keep callbacks in refs so the map's one-time setup always reads the latest values.
  const disabledRef = useRef(disabled);
  useEffect(() => {
    disabledRef.current = disabled;
  }, [disabled]);

  const onMapClickRef = useRef(onMapClick);
  onMapClickRef.current = onMapClick;

  // ----- Enable / disable map interactions -----
  useEffect(() => {
    if (!mapReady) return;
    const map = mapRef.current;
    if (!map) return;

    if (disabled) {
      map.dragPan.disable();
      map.scrollZoom.disable();
      map.boxZoom.disable();
      map.dragRotate.disable();
      map.keyboard.disable();
      map.doubleClickZoom.disable();
      map.touchZoomRotate.disable();
    } else {
      map.dragPan.enable();
      map.scrollZoom.enable();
      map.boxZoom.enable();
      map.dragRotate.enable();
      map.keyboard.enable();
      map.doubleClickZoom.enable();
      map.touchZoomRotate.enable();
    }
  }, [disabled, mapVersion]);

  // ----- Apply height to the container -----
  useEffect(() => {
    if (mapContainerRef.current) {
      mapContainerRef.current.style.height = height ?? "";
    }
  }, [height]);

  // ----- Initialise the map (once, lazily when container enters viewport) -----
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;
    if (typeof document === "undefined") return;
    if (typeof window === "undefined") return;

    const createMap = () => {
      if (mapRef.current) return; // guard against double-create (e.g. React StrictMode)

      // Resolve the initial base layer so we can bake it into the style.
      // This avoids a race where the "load" event fires before the
      // base-layer sync effect runs, leaving the map with a blank canvas.
      const initialBase = baseCtx.availableBaseLayers.find(
        (l) => l.id === baseCtx.activeBaseLayerId,
      );

      const initialStyle: maplibregl.StyleSpecification = {
        ...EMPTY_STYLE,
        sources: initialBase ? { ...initialBase.sources } : {},
        layers: initialBase ? [...initialBase.layers] : [],
      };

      const mapOptions: maplibregl.MapOptions = {
        container,
        style: initialStyle,
        attributionControl: {},
        locale: {
          "FullscreenControl.Enter": t("fullscreen.enter"),
          "FullscreenControl.Exit": t("fullscreen.exit"),
          "NavigationControl.ZoomIn": t("zoom.in"),
          "NavigationControl.ZoomOut": t("zoom.out"),
          "Map.Title": t("map.label"),
          "Marker.Title": t("map.marker"),
          "AttributionControl.ToggleAttribution": t("map.toggleAttribution"),
        },
      };

      if (initialCoordinate) {
        mapOptions.center = [
          initialCoordinate.longitude,
          initialCoordinate.latitude,
        ];
        mapOptions.zoom = 14;
      } else {
        mapOptions.bounds = defaultBounds;
        mapOptions.fitBoundsOptions = { padding: 20 };
      }

      // Styrbord's look for the map (see MapPicker.module.css): every map
      // gets it, also an app's own map built on this hook.
      container.dataset.styrbordMap = "";
      const map = new maplibregl.Map(mapOptions);
      trackLoad(map);
      // Zoom above fullscreen, as one keyboard toolbar (see ControlStack).
      const controls: maplibregl.IControl[] = [];
      if (showZoomControls) {
        controls.push(new maplibregl.NavigationControl({ showCompass: false }));
      }
      if (showFullscreenControl) {
        controls.push(new maplibregl.FullscreenControl());
      }
      if (controls.length > 0) {
        map.addControl(
          new ControlStack(controls, t("controls.label")),
          "bottom-right",
        );
      }
      map.on("remove", enableControlTooltips(map.getContainer()));
      map.on("remove", dismissTooltipsOnTouch(map.getContainer()));

      // Record that the initial base layer is already on the map, so the
      // base-layer sync effect won't try to re-add it.
      appliedBaseLayerRef.current = initialBase ?? null;

      mapRef.current = map;
      mapVersionRef.current += 1;
      setMapVersion(mapVersionRef.current);

      // Lets the map's CSS fade the controls while the user pans, so they hide
      // less of the map. Set on the DOM directly: no re-render per drag.
      map.on("dragstart", () => {
        container.dataset.panning = "";
      });
      map.on("dragend", () => {
        delete container.dataset.panning;
      });

      map.on("click", (e: maplibregl.MapMouseEvent) => {
        if (disabledRef.current) return;
        const { lng, lat } = e.lngLat;
        onMapClickRef.current?.({
          latitude: roundToDecimals(clampLatitude(lat), 6),
          longitude: roundToDecimals(clampLongitude(lng), 6),
        });
      });
    };

    const destroyMap = () => {
      const map = mapRef.current;
      if (!map) return;
      const canvas = map.getCanvas();
      const gl = canvas?.getContext("webgl2") ?? canvas?.getContext("webgl");
      const ext = gl?.getExtension("WEBGL_lose_context");
      map.remove();
      ext?.loseContext();
      mapRef.current = null;
      setMapVersion(0);
      appliedBaseLayerRef.current = null;
      appliedLayersRef.current = new Map();
    };

    // Create the map immediately if the container is already visible; otherwise
    // defer until it enters the viewport. This avoids creating many WebGL
    // contexts for off-screen components (e.g. Storybook Docs renders all stories).
    const rect = container.getBoundingClientRect();
    const vH = window.innerHeight || document.documentElement.clientHeight;
    const vW = window.innerWidth || document.documentElement.clientWidth;
    const inViewport =
      rect.bottom > 0 && rect.right > 0 && rect.top < vH && rect.left < vW;

    if (inViewport) {
      createMap();
      return destroyMap;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          createMap();
        }
      },
      { threshold: 0 },
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      destroyMap();
    };
  }, []);

  // ----- Fit map to viewBounds when they change -----
  useEffect(() => {
    if (!mapReady) return;
    const map = mapRef.current;
    if (!map || !viewBounds || viewBounds.length === 0) return;

    const coords = viewBounds.flat();
    if (coords.length === 0) return;

    let minLng = Infinity;
    let maxLng = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;

    for (const [lng, lat] of coords) {
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    }

    map.fitBounds(
      [
        [minLng, minLat],
        [maxLng, maxLat],
      ],
      { padding: 20, duration: 300 },
    );
  }, [viewBounds, mapVersion]);

  // ----- Sync base layer to the MapLibre instance -----
  const appliedBaseLayerRef = useRef<BaseLayerDefinition | null>(null);

  useEffect(() => {
    if (!mapReady) return;
    const map = mapRef.current;
    if (!map) return;

    const syncBaseLayer = () => {
      const desired = baseCtx.availableBaseLayers.find(
        (l) => l.id === baseCtx.activeBaseLayerId,
      );
      const current = appliedBaseLayerRef.current;

      // Nothing to do if the same base layer is already applied.
      if (current?.id === desired?.id) return;

      // Remove the previous base layer sources & layers.
      if (current) {
        removeFromMap(map, current);
      }

      // Add the new base layer at the bottom of the layer stack.
      if (desired) {
        // Determine the id of the first existing layer on the map so we can
        // insert the base layer *below* all overlays.
        const firstExistingLayerId = map.getStyle().layers?.[0]?.id;

        for (const [srcId, srcSpec] of Object.entries(desired.sources)) {
          if (!map.getSource(srcId)) {
            map.addSource(srcId, srcSpec);
          }
        }
        for (const layerSpec of desired.layers) {
          if (!map.getLayer(layerSpec.id)) {
            map.addLayer(layerSpec, firstExistingLayerId);
          }
        }
      }

      appliedBaseLayerRef.current = desired ?? null;
    };

    return whenLoaded(map, syncBaseLayer);
  }, [baseCtx.activeBaseLayerId, baseCtx.availableBaseLayers, mapVersion]);

  // ----- Sync overlay layers to the MapLibre instance -----
  // Definitions on the map by id — kept so a layer that has left the contexts
  // can still be taken off.
  const appliedLayersRef = useRef<Map<string, LayerDefinition>>(new Map());

  useEffect(() => {
    if (!mapReady) return;
    const map = mapRef.current;
    if (!map) return;

    const syncLayers = () => {
      // Merge built-in + custom definitions. Built-in render below custom.
      const allDefs: LayerDefinition[] = [
        ...builtInCtx.availableLayers,
        ...customCtx.layers,
        ...wmsCatalogCtx.layers,
      ];
      const allVisibleIds = new Set([
        ...builtInCtx.visibleLayerIds,
        ...customCtx.visibleLayerIds,
        ...wmsCatalogCtx.visibleLayerIds,
      ]);

      const desiredIds = new Set(allDefs.map((d) => d.id));
      const applied = appliedLayersRef.current;

      // 1. Remove layers that are no longer in the definitions
      for (const [prevId, prevDef] of applied) {
        if (!desiredIds.has(prevId)) {
          removeFromMap(map, prevDef);
          applied.delete(prevId);
        }
      }

      // 2. Add new layers / update changed ones / update visibility
      for (const def of allDefs) {
        const visibility = allVisibleIds.has(def.id) ? "visible" : "none";
        const prevDef = applied.get(def.id);
        // Where a re-added layer goes, so replacing it keeps its place in
        // the stack instead of jumping to the top.
        let beforeId: string | undefined;

        if (prevDef && prevDef !== def) {
          if (canUpdateInPlace(prevDef, def)) {
            updateGeoJsonData(map, prevDef, def);
            applied.set(def.id, def);
          } else {
            beforeId = layerAbove(map, prevDef);
            removeFromMap(map, prevDef);
            applied.delete(def.id);
          }
        }

        if (!applied.has(def.id)) {
          // Add sources. One shared with another definition is still on the
          // map; bring it up to date rather than skip it.
          for (const [srcId, srcSpec] of Object.entries(def.sources)) {
            const specOnMap =
              prevDef?.sources[srcId] ?? appliedSourceSpec(applied, srcId);
            syncSource(map, srcId, srcSpec, specOnMap);
          }
          // Add layers
          for (const layerSpec of def.layers) {
            if (!map.getLayer(layerSpec.id)) {
              map.addLayer(layerSpec, beforeId);
            }
            map.setLayoutProperty(layerSpec.id, "visibility", visibility);
          }
          applied.set(def.id, def);
        } else {
          // Already on map — just update visibility
          for (const layerSpec of def.layers) {
            if (map.getLayer(layerSpec.id)) {
              map.setLayoutProperty(layerSpec.id, "visibility", visibility);
            }
          }
        }
      }
    };

    // The map might still be loading its initial style. Wait for "load" if so.
    return whenLoaded(map, syncLayers);
  }, [
    builtInCtx.availableLayers,
    builtInCtx.visibleLayerIds,
    customCtx.layers,
    customCtx.visibleLayerIds,
    wmsCatalogCtx.layers,
    wmsCatalogCtx.visibleLayerIds,
    mapVersion,
  ]);

  // ----- Easter egg: hidden rounded triangle at deep zoom -----
  useEffect(() => {
    if (!mapReady) return;
    const map = mapRef.current;
    if (!map) return;

    const addEasterEgg = () => {
      if (map.getSource("easter-egg-src")) return;
      map.addSource("easter-egg-src", {
        type: "geojson",
        data: EASTER_EGG_GEOJSON,
      });
      map.addLayer({
        id: "easter-egg-fill",
        type: "fill",
        source: "easter-egg-src",
        minzoom: 16,
        paint: {
          "fill-color": ["get", "fill"],
          "fill-opacity": 0.85,
        },
      });
      map.addLayer({
        id: "easter-egg-outline",
        type: "line",
        source: "easter-egg-src",
        minzoom: 16,
        paint: {
          "line-color": ["get", "stroke"],
          "line-width": 2,
        },
      });
    };

    if (map.loaded()) {
      addEasterEgg();
    } else {
      map.once("load", addEasterEgg);
    }
  }, [mapVersion]);

  return { mapContainerRef, mapRef, mapReady, mapVersion };
}

// ---------------------------------------------------------------------------
// Helpers (module-level to avoid re-creation)
// ---------------------------------------------------------------------------

/**
 * Whether `next` can replace `prev` on the map with `setData` alone: same
 * source specs apart from GeoJSON `data`, and same layer specs.
 */
function canUpdateInPlace(prev: LayerDefinition, next: LayerDefinition) {
  const withoutData = (def: LayerDefinition) =>
    JSON.stringify([
      Object.entries(def.sources).map(([id, spec]) => [
        id,
        { ...spec, data: undefined },
      ]),
      def.layers,
    ]);
  return withoutData(prev) === withoutData(next);
}

/** Id of the style layer directly above `def`'s topmost layer, if any. */
function layerAbove(
  map: maplibregl.Map,
  def: LayerDefinition,
): string | undefined {
  const order = map.getLayersOrder();
  const ownIds = new Set(def.layers.map((l) => l.id));
  const top = order.findLastIndex((id) => ownIds.has(id));
  return top === -1 ? undefined : order[top + 1];
}

/** Push changed GeoJSON `data` from `next` into the sources already on the map. */
function updateGeoJsonData(
  map: maplibregl.Map,
  prev: LayerDefinition,
  next: LayerDefinition,
) {
  for (const [srcId, nextSpec] of Object.entries(next.sources)) {
    const prevSpec = prev.sources[srcId];
    if (nextSpec.type !== "geojson" || prevSpec?.type !== "geojson") continue;
    if (prevSpec.data === nextSpec.data) continue;
    const source = map.getSource(srcId);
    if (source instanceof maplibregl.GeoJSONSource) {
      source.setData(nextSpec.data);
    }
  }
}

function removeFromMap(
  map: maplibregl.Map,
  def: LayerDefinition | BaseLayerDefinition,
) {
  for (const layerSpec of def.layers) {
    if (map.getLayer(layerSpec.id)) {
      map.removeLayer(layerSpec.id);
    }
  }
  // A source another definition's layers still use must stay — MapLibre
  // refuses to remove it, and those layers would lose their data.
  for (const srcId of Object.keys(def.sources)) {
    if (map.getSource(srcId) && layersUsing(map, srcId).length === 0) {
      map.removeSource(srcId);
    }
  }
}

/** Ids of the style layers drawing from `srcId`, bottom to top. */
function layersUsing(map: maplibregl.Map, srcId: string): string[] {
  return map
    .getLayersOrder()
    .filter((id) => map.getLayer(id)?.source === srcId);
}

/** The spec an applied definition put on the map for `srcId`, if any. */
function appliedSourceSpec(
  applied: Map<string, LayerDefinition>,
  srcId: string,
): maplibregl.SourceSpecification | undefined {
  for (const def of applied.values()) {
    if (def.sources[srcId]) return def.sources[srcId];
  }
  return undefined;
}

/**
 * Put `spec` on the map as `srcId`. `specOnMap` is what is there now, if
 * known. A missing source is added. A GeoJSON source whose spec only differs
 * in `data` gets the new data. Any other change means recreating the source,
 * which MapLibre only allows with no layer using it — so the layers drawing
 * from it are taken off first and put back in their place after.
 */
function syncSource(
  map: maplibregl.Map,
  srcId: string,
  spec: maplibregl.SourceSpecification,
  specOnMap: maplibregl.SourceSpecification | undefined,
) {
  const source = map.getSource(srcId);
  if (!source) {
    map.addSource(srcId, spec);
    return;
  }
  if (!specOnMap || specOnMap === spec) return;

  const withoutData = (s: maplibregl.SourceSpecification) =>
    JSON.stringify({ ...s, data: undefined });
  if (withoutData(specOnMap) === withoutData(spec)) {
    if (
      spec.type === "geojson" &&
      specOnMap.type === "geojson" &&
      spec.data !== specOnMap.data &&
      source instanceof maplibregl.GeoJSONSource
    ) {
      source.setData(spec.data);
    }
    return;
  }

  const order = map.getLayersOrder();
  const users = new Set(layersUsing(map, srcId));
  const saved = order.flatMap((id, i) => {
    const layer = map.getLayer(id);
    if (!users.has(id) || !layer) return [];
    const beforeId = order.slice(i + 1).find((above) => !users.has(above));
    return [{ spec: layer.serialize(), beforeId }];
  });
  for (const id of users) map.removeLayer(id);
  map.removeSource(srcId);
  map.addSource(srcId, spec);
  for (const { spec: layerSpec, beforeId } of saved) {
    map.addLayer(layerSpec, beforeId);
  }
}

// ---------------------------------------------------------------------------
// Easter eggs – small rounded triangles visible only at deep zoom.
// ~25 m circumradius, corners smoothed with arcs.
// ---------------------------------------------------------------------------
const EASTER_EGG_GEOJSON: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    // Brown triangle at 59.2165629°N, 10.9500666°E
    {
      type: "Feature",
      properties: { fill: "#8B4513", stroke: "#5C2D0A" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [10.9501935, 59.2167004],
            [10.9501427, 59.2167364],
            [10.950092, 59.2167544],
            [10.9500666, 59.2167567],
            [10.9500412, 59.2167544],
            [10.9499905, 59.2167364],
            [10.9499397, 59.2167004],
            [10.9497705, 59.2165504],
            [10.949735, 59.2165099],
            [10.9497299, 59.2164784],
            [10.9497388, 59.216466],
            [10.9497553, 59.2164559],
            [10.9498111, 59.2164424],
            [10.9498974, 59.2164379],
            [10.9502358, 59.2164379],
            [10.9503221, 59.2164424],
            [10.9503779, 59.2164559],
            [10.9503944, 59.216466],
            [10.9504033, 59.2164784],
            [10.9503982, 59.2165099],
            [10.9503627, 59.2165504],
            [10.9501935, 59.2167004],
          ],
        ],
      },
    },
    // Red/pink triangle at 62.4595714°N, 6.1022856°E
    {
      type: "Feature",
      properties: { fill: "#E8466A", stroke: "#A1203E" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [6.1024125, 62.4597089],
            [6.1023617, 62.4597449],
            [6.102311, 62.4597629],
            [6.1022856, 62.4597652],
            [6.1022602, 62.4597629],
            [6.1022095, 62.4597449],
            [6.1021587, 62.4597089],
            [6.1019895, 62.4595589],
            [6.101954, 62.4595184],
            [6.1019489, 62.4594869],
            [6.1019578, 62.4594745],
            [6.1019743, 62.4594644],
            [6.1020301, 62.4594509],
            [6.1021164, 62.4594464],
            [6.1024548, 62.4594464],
            [6.1025411, 62.4594509],
            [6.1025969, 62.4594644],
            [6.1026134, 62.4594745],
            [6.1026223, 62.4594869],
            [6.1026172, 62.4595184],
            [6.1025817, 62.4595589],
            [6.1024125, 62.4597089],
          ],
        ],
      },
    },
  ],
};
