/**
 * The one way kart draws an icon: a Material Symbols path (Outlined, weight
 * 300, as in the Figma sketches), in the text colour, thickened by a thin
 * stroke so it reads like the rest of the map UI.
 *
 * The stroke is 2 % of the icon's width — 0.4 px at 20 px, and 19.2 in
 * Material's 960 viewBox. The zoom and fullscreen icons, which MapLibre draws
 * as CSS masks, carry the same 19.2 by hand (MapPicker.module.css); change
 * both together.
 *
 * Inside an element with `data-icon-surface="filled"` (e.g. an active button
 * with a solid background), a light icon drops the stroke — see
 * MapIcon.module.css.
 *
 * Paths come from Material Symbols, weight 300, e.g.
 * https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/<name>/wght300/20px.svg
 */

import styles from "./MapIcon.module.css";

/** Stroke as a share of the viewBox width. */
const STROKE_RATIO = 0.02;

export interface MapIconProps {
  /** The `d` of the Material Symbols path. */
  d: string;
  /**
   * The path's viewBox. Material's own SVGs use `0 -960 960 960` (the
   * default); icons exported from Figma at 20 px use `0 0 20 20`.
   */
  viewBox?: string;
  /** Rendered size in px. Defaults to 20, the map buttons' icon size. */
  size?: number;
  className?: string;
}

export function MapIcon({
  d,
  viewBox = "0 -960 960 960",
  size = 20,
  className,
}: MapIconProps) {
  const width = Number(viewBox.split(/\s+/)[2]);
  return (
    <svg
      className={[styles.icon, className].filter(Boolean).join(" ")}
      width={size}
      height={size}
      viewBox={viewBox}
      fill="currentColor"
      strokeWidth={width * STROKE_RATIO}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export default MapIcon;
