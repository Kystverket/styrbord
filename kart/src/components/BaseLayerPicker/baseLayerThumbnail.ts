import type { BaseLayerDefinition } from "~/utility/layers.types";

/**
 * Where the thumbnails are cut from: the coast at Ålesund, where sea, islands
 * and land meet in one tile, so the base maps' differences show.
 */
const THUMBNAIL_CENTER = { lng: 6.15, lat: 62.47 };
const THUMBNAIL_ZOOM = 9;

/** Half the width of the Web Mercator world, in metres. */
const MERCATOR_EXTENT = 20037508.342789244;

/**
 * The image that stands for a base layer in the picker: its `thumbnail`, or
 * else one tile of its first raster source. Vector base layers have no tile
 * to show, so they get `undefined` and the picker falls back to an icon.
 */
export function baseLayerThumbnail(
  layer: BaseLayerDefinition,
): string | undefined {
  if (layer.thumbnail) return layer.thumbnail;

  for (const source of Object.values(layer.sources)) {
    if (source.type !== "raster" || !source.tiles?.length) continue;

    const z = Math.min(THUMBNAIL_ZOOM, source.maxzoom ?? THUMBNAIL_ZOOM);
    const n = 2 ** z;
    const lat = (THUMBNAIL_CENTER.lat * Math.PI) / 180;
    const x = Math.floor(((THUMBNAIL_CENTER.lng + 180) / 360) * n);
    const y = Math.floor(
      ((1 - Math.log(Math.tan(lat) + 1 / Math.cos(lat)) / Math.PI) / 2) * n,
    );

    // For WMS sources, which ask for a bounding box rather than a tile.
    const size = (2 * MERCATOR_EXTENT) / n;
    const minX = -MERCATOR_EXTENT + x * size;
    const maxY = MERCATOR_EXTENT - y * size;
    const bbox = [minX, maxY - size, minX + size, maxY].join(",");

    return source.tiles[0]
      .replace("{z}", String(z))
      .replace("{x}", String(x))
      .replace("{y}", String(y))
      .replace("{bbox-epsg-3857}", bbox);
  }
  return undefined;
}
