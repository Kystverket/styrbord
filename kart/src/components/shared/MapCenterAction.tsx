import { useEffect, useState, type RefObject } from "react";
import type * as maplibregl from "maplibre-gl";
import { Tooltip } from "@kystverket/styrbord";
import styles from "./MapCenterAction.module.css";
import { useTranslation } from "~/translations";
import { hideTooltip } from "~/utility/hideTooltip";
import { MapIcon } from "./MapIcon";

export interface MapCenterActionProps {
  /** Ref to the MapLibre map instance. */
  mapRef: RefObject<maplibregl.Map | null>;
  /**
   * Controls visibility.
   * - `true` — always visible
   * - `false` — always hidden
   * - `undefined` — auto-detect (visible on touch devices)
   */
  visible?: boolean;
  /**
   * What pressing the button does, which sets its text.
   * - `"select"` (default) — picks the location: "Velg"
   * - `"setPoint"` — places a point: "Sett punkt"
   * - `"addPoint"` — adds a point to a line or polygon: "Legg til punkt"
   */
  action?: "select" | "setPoint" | "addPoint";
  /**
   * A second button in the same box, after the main one — e.g. the editor's
   * "Ferdig" while a line or polygon is drawn. Left out, only the main
   * button shows.
   */
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  /**
   * Shows a cross at the end of the box, after a divider, that calls this —
   * e.g. the editor's way out of a drawing mode. Left out, there is no cross.
   */
  onCancel?: () => void;
}

// ---------------------------------------------------------------------------
// Crosshair SVG — + with a small ring in the centre
// ---------------------------------------------------------------------------

/*
 * Stroke 2.5. The circle (r 3.5) keeps the 2.25 px hole the thinner 1.5 px
 * version had; the arms stop 8 px from the centre, 3 px clear of the circle.
 */
const CROSSHAIR_STROKE = 2.5;
/* A white casing, 1 px on each side, drawn under the strokes: the crosshair
   reads on a light map and on the dark page around the tiles alike. */
const CROSSHAIR_CASING = CROSSHAIR_STROKE + 2;

/*
 * Round ends. The visible arms still run from 1 to 12 px out of 40: the
 * end points sit half a stroke inside that, and the casing's round ends
 * reach 1 px further, still inside the 40 px box.
 */
const ARM_OUTER = 1 + CROSSHAIR_STROKE / 2;
const ARM_INNER = 12 - CROSSHAIR_STROKE / 2;

function CrosshairShapes({ strokeWidth }: { strokeWidth: number }) {
  return (
    <g
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      fill="none"
    >
      {/* Horizontal line */}
      <line x1={ARM_OUTER} y1="20" x2={ARM_INNER} y2="20" />
      <line x1={40 - ARM_INNER} y1="20" x2={40 - ARM_OUTER} y2="20" />
      {/* Vertical line */}
      <line x1="20" y1={ARM_OUTER} x2="20" y2={ARM_INNER} />
      <line x1="20" y1={40 - ARM_INNER} x2="20" y2={40 - ARM_OUTER} />
      {/* Center circle */}
      <circle cx="20" cy="20" r="3.5" />
    </g>
  );
}

function CrosshairIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={styles.crosshairSvg}
    >
      <g className={styles.crosshairCasing}>
        <CrosshairShapes strokeWidth={CROSSHAIR_CASING} />
      </g>
      <CrosshairShapes strokeWidth={CROSSHAIR_STROKE} />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Button icon — the crosshair in small, so the button reads as "pick here"
// ---------------------------------------------------------------------------

/*
 * Same shape as CrosshairIcon at 18 px: a ring with a hole, a gap, then arms
 * out to the edge. Drawn on a 24 grid with a 2-unit stroke (1.5 px), since the
 * crosshair's own proportions scaled down would be too thin to read.
 */
function TargetIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {/* End points half a stroke in, so the round ends stay inside. */}
      <line x1="1" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="23" y2="12" />
      <line x1="12" y1="1" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/** Material Symbols `check`, for the secondary action. */
function CheckIcon() {
  return (
    <MapIcon
      size={18}
      d="M389-280.85 209.62-459.23 246.38-497 389-354.38 713.62-678l36.76 36.77L389-280.85Z"
    />
  );
}

/** Material Symbols `close`, for the cancel button. */
function CloseIcon() {
  return (
    <MapIcon
      size={18}
      d="M291-253.85 253.85-291l189-189-189-189L291-706.15l189 189 189-189L706.15-669l-189 189 189 189L669-253.85l-189-189-189 189Z"
    />
  );
}

// ---------------------------------------------------------------------------
// Texts per action
// ---------------------------------------------------------------------------

const ACTION_KEYS = {
  select: {
    buttonText: "mapCenterAction.buttonText",
    ariaLabel: "mapCenterAction.ariaLabel",
  },
  setPoint: {
    buttonText: "mapCenterAction.setPoint",
    ariaLabel: "mapCenterAction.setPointAriaLabel",
  },
  addPoint: {
    buttonText: "mapCenterAction.addPoint",
    ariaLabel: "mapCenterAction.addPointAriaLabel",
  },
} as const;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * MapCenterAction — renders a crosshair at the map center and a button
 * that triggers a synthetic click at the center of the map.
 *
 * Shown by default on touch-primary devices (pointer: coarse).
 * Can be overridden with the `visible` prop.
 */
export function MapCenterAction({
  mapRef,
  visible,
  action = "select",
  secondaryAction,
  onCancel,
}: MapCenterActionProps) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const show = visible ?? isTouchDevice;

  if (!show) return null;

  const handleClick = () => {
    const map = mapRef.current;
    if (!map) return;

    const canvas = map.getCanvas();
    const rect = canvas.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Dispatch synthetic events at the map center to trigger both terra-draw
    // and MapLibre click handlers.
    //
    // 1. pointermove — terra-draw's linestring/polygon modes track the last
    //    mouse position for provisional "rubber band" rendering. Without this,
    //    the provisional coordinate stays at the user's last real mouse
    //    position and a vertex is committed there instead of at center.
    //
    // 2. pointerdown + pointerup — terra-draw detects clicks from this pair
    //    (it ignores plain 'click' events). The pair without drag movement
    //    triggers the active mode's onClick handler.
    //
    // 3. click — MapLibre's map event system listens for DOM click events to
    //    fire map.on('click'). This is needed for onMapClick in components
    //    like CoordinateField that don't use terra-draw.
    const shared: PointerEventInit = {
      clientX: centerX,
      clientY: centerY,
      bubbles: true,
      pointerId: 1,
      isPrimary: true,
      pointerType: "touch",
      button: 0,
      buttons: 1,
    };

    canvas.dispatchEvent(new PointerEvent("pointermove", shared));
    canvas.dispatchEvent(new PointerEvent("pointerdown", shared));
    canvas.dispatchEvent(
      new PointerEvent("pointerup", { ...shared, buttons: 0 }),
    );
    canvas.dispatchEvent(
      new MouseEvent("click", {
        clientX: centerX,
        clientY: centerY,
        bubbles: true,
        button: 0,
      }),
    );
  };

  return (
    <>
      {/* The light scheme, as the map is light in either scheme. */}
      <div className={styles.crosshair} data-color-scheme="light">
        <CrosshairIcon />
      </div>
      <div className={styles.actionBar} data-map-overlay>
        <button
          type="button"
          className={styles.actionButton}
          onClick={handleClick}
          aria-label={t(ACTION_KEYS[action].ariaLabel)}
        >
          <TargetIcon />
          <span>{t(ACTION_KEYS[action].buttonText)}</span>
        </button>
        {secondaryAction && (
          <>
            <div className={styles.actionDivider} />
            <button
              type="button"
              className={styles.actionButton}
              onClick={secondaryAction.onClick}
            >
              <CheckIcon />
              <span>{secondaryAction.label}</span>
            </button>
          </>
        )}
        {onCancel && (
          <>
            <div className={styles.actionDivider} />
            <Tooltip content={t("mapCenterAction.cancel")} placement="top">
              <button
                type="button"
                data-size="sm"
                className={[styles.actionButton, styles.iconButton].join(" ")}
                onClick={() => {
                  hideTooltip();
                  onCancel();
                }}
                aria-label={t("mapCenterAction.cancel")}
              >
                <CloseIcon />
              </button>
            </Tooltip>
          </>
        )}
      </div>
    </>
  );
}

export default MapCenterAction;
