import type * as maplibregl from "maplibre-gl";
import { enableRovingFocus } from "~/utility/rovingFocus";

/**
 * Wraps several MapLibre controls (zoom, fullscreen) in one keyboard toolbar:
 * a single tab stop, with the arrow keys moving between their buttons.
 *
 * MapLibre gives each control its own container in the corner, next to the
 * attribution. A toolbar role on that corner would take in the attribution's
 * links too, so the controls get a wrapper of their own instead. The wrapper
 * adds no box: the controls inside keep MapLibre's floats and margins, so
 * they look and stack as they did when added one by one.
 */
export class ControlStack implements maplibregl.IControl {
  private container: HTMLElement | null = null;
  private stopRoving: (() => void) | null = null;

  constructor(
    private readonly controls: maplibregl.IControl[],
    private readonly label: string,
  ) {}

  onAdd(map: maplibregl.Map): HTMLElement {
    const container = document.createElement("div");
    container.setAttribute("role", "toolbar");
    container.setAttribute("aria-orientation", "vertical");
    container.setAttribute("aria-label", this.label);
    container.dataset.mapControls = "";
    for (const control of this.controls) container.append(control.onAdd(map));
    this.stopRoving = enableRovingFocus(container);
    this.container = container;
    return container;
  }

  onRemove(map: maplibregl.Map): void {
    this.stopRoving?.();
    for (const control of this.controls) control.onRemove(map);
    this.container?.remove();
    this.container = null;
  }
}

/**
 * The map's ControlStack, for a control that should join the toolbar (e.g.
 * GeoJsonViewer's "show all") rather than stand apart as its own tab stop.
 * Null when the map has no zoom or fullscreen control.
 */
export function getControlStack(map: maplibregl.Map): HTMLElement | null {
  return map.getContainer().querySelector<HTMLElement>("[data-map-controls]");
}
