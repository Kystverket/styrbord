/**
 * Swaps the browser's `title` tooltips on MapLibre's control buttons (zoom,
 * fullscreen) for Designsystemet tooltips, so they look like the editor
 * toolbar's.
 *
 * MapLibre owns these buttons and keeps rewriting `title` — the fullscreen
 * button flips between "enter" and "exit" — so this watches for it and moves
 * each new value into `data-tooltip`. The `title` is removed, or the browser
 * would show its own tooltip on top. `aria-label` is left to MapLibre.
 *
 * Returns a function that stops watching.
 */
export function enableControlTooltips(container: HTMLElement): () => void {
  const apply = () => {
    for (const button of container.querySelectorAll<HTMLButtonElement>(
      ".maplibregl-ctrl-group button[title]",
    )) {
      button.dataset.tooltip = button.title;
      // Left of the buttons, which sit at the map's right edge.
      button.dataset.placement = "left";
      // Small, like the toolbar's. MapPicker.module.css keeps the button's
      // own size from following.
      button.dataset.size = "sm";
      button.removeAttribute("title");
    }
  };

  apply();
  const observer = new MutationObserver(apply);
  observer.observe(container, {
    subtree: true,
    childList: true,
    attributeFilter: ["title"],
  });
  return () => observer.disconnect();
}
