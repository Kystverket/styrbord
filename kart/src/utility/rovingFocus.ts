/**
 * Roving tabindex for a group of buttons (WAI-ARIA toolbar pattern): the
 * group is one tab stop, and the arrow keys, Home and End move between its
 * buttons. Without it, a keyboard user crossing the map on the way through a
 * form has to tab past every button in it.
 *
 * DOM-based rather than React state, so it also works on MapLibre's own
 * control buttons. Buttons may come and go (the editor's delete button, a
 * zoom button disabled at the zoom limit); the group re-checks on every
 * change, and the tab stop stays on the button last used while it exists,
 * then falls back to the pressed one, then the first.
 *
 * The caller gives the container its role and label. Returns a function that
 * stops it.
 */
export function enableRovingFocus(
  container: HTMLElement,
  itemSelector = "button",
): () => void {
  let current: HTMLElement | null = null;

  const items = () =>
    [...container.querySelectorAll<HTMLElement>(itemSelector)].filter(
      // Rendered size only counts once in the page: MapLibre builds its
      // controls detached and attaches them afterwards.
      (el) =>
        !el.matches(":disabled") &&
        (!el.isConnected || el.getClientRects().length > 0),
    );

  const update = () => {
    const list = items();
    const stop =
      (current && list.includes(current) ? current : null) ??
      list.find((el) => el.getAttribute("aria-pressed") === "true") ??
      list[0];
    for (const el of list) {
      const value = el === stop ? "0" : "-1";
      if (el.getAttribute("tabindex") !== value) el.tabIndex = Number(value);
    }
    // The focused button went away (e.g. the delete button, after deleting):
    // keep the keyboard user in the group rather than back at the page top.
    if (current && !current.isConnected) {
      current = null;
      if (stop && document.activeElement === document.body) stop.focus();
    }
  };

  const onFocusIn = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    if (!items().includes(target)) return;
    current = target;
    update();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const list = items();
    const index = list.indexOf(e.target as HTMLElement);
    if (index === -1) return;
    let next: number;
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = (index + 1) % list.length;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = (index - 1 + list.length) % list.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = list.length - 1;
        break;
      default:
        return;
    }
    // Also keeps the arrow keys from reaching MapLibre, which would pan.
    e.preventDefault();
    e.stopPropagation();
    list[next].focus();
  };

  update();
  container.addEventListener("focusin", onFocusIn);
  container.addEventListener("keydown", onKeyDown);
  // Watching `tabindex` too would loop on our own writes; update() only
  // writes when the value changes, but there is no need to hear them.
  const observer = new MutationObserver(update);
  observer.observe(container, {
    subtree: true,
    childList: true,
    attributeFilter: ["disabled", "aria-pressed", "style", "class"],
  });

  return () => {
    observer.disconnect();
    container.removeEventListener("focusin", onFocusIn);
    container.removeEventListener("keydown", onKeyDown);
  };
}
