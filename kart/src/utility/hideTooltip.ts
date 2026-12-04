/**
 * Closes the open Designsystemet tooltip.
 *
 * Call it from a button that removes itself when pressed (the editor's delete
 * button, the action bar's cancel). Designsystemet closes a tooltip when the
 * pointer moves onto something else, and a button that disappears under a
 * still pointer never gets that — the tooltip stays on screen until the user
 * moves the mouse, and on a touch screen until the next tap.
 *
 * A mouse move on `<body>` is what its own listener reacts to. Not Escape,
 * which would also reach the app's own Escape handlers, such as a dialog's.
 */
export function hideTooltip(): void {
  document.body.dispatchEvent(new MouseEvent("mousemove", { bubbles: true }));
}

/**
 * Closes a tooltip opened by tapping its button, for everything inside
 * `container`. Designsystemet opens a tooltip on focus, and a tap focuses the
 * button; with no pointer to move away, the tooltip then stays on screen over
 * the map until the next tap somewhere else. On touch the button has already
 * done what it says, so the tooltip only gets in the way.
 *
 * Returns a function that stops it.
 */
export function dismissTooltipsOnTouch(container: HTMLElement): () => void {
  let touch = false;
  const onPointerDown = (e: PointerEvent) => {
    touch = e.pointerType === "touch";
  };
  const onClick = (e: MouseEvent) => {
    if (touch && (e.target as Element).closest?.("[data-tooltip]")) {
      hideTooltip();
    }
  };
  container.addEventListener("pointerdown", onPointerDown, true);
  container.addEventListener("click", onClick, true);
  return () => {
    container.removeEventListener("pointerdown", onPointerDown, true);
    container.removeEventListener("click", onClick, true);
  };
}
