import { useRef } from "react";
import styles from "./SkipMapLink.module.css";
import { useTranslation } from "~/translations";

const TABBABLE =
  "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable='true']";

/** The first element after `el` in tab order that is not inside it. */
function nextTabbableAfter(el: HTMLElement): HTMLElement | undefined {
  return [...document.querySelectorAll<HTMLElement>(TABBABLE)].find(
    (candidate) =>
      el.compareDocumentPosition(candidate) &
        Node.DOCUMENT_POSITION_FOLLOWING &&
      !el.contains(candidate) &&
      candidate.tabIndex >= 0 &&
      !candidate.matches(":disabled") &&
      !candidate.closest("[inert]") &&
      candidate.getClientRects().length > 0,
  );
}

/**
 * "Hopp over kartet" — the map's first tab stop, hidden until focused. Moves
 * focus to whatever comes after the map, so a keyboard user filling in a form
 * need not cross the map's toolbars.
 *
 * Goes first inside the map container. A button rather than a link: there is
 * no fixed target to link to, since the map does not know what follows it.
 */
export function SkipMapLink() {
  const { t } = useTranslation();
  const ref = useRef<HTMLButtonElement>(null);

  const skip = () => {
    const map = ref.current?.parentElement;
    if (!map) return;
    const next = nextTabbableAfter(map);
    if (next) next.focus();
    else ref.current?.blur();
  };

  return (
    <button
      ref={ref}
      type="button"
      className={styles.skipMapLink}
      onClick={skip}
    >
      {t("skipMap")}
    </button>
  );
}

export default SkipMapLink;
