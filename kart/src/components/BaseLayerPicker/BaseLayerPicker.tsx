import { useEffect, useId, useRef, useState } from "react";
import type { ReactElement } from "react";
import { useMapLayers } from "~/hooks/useMapLayers";
import { MapIcon } from "~/components/shared/MapIcon";
import { useTranslation } from "~/translations";
import type { BaseLayerDefinition } from "~/utility/layers.types";
import { baseLayerThumbnail } from "./baseLayerThumbnail";
import type { BaseLayerPickerProps } from "./BaseLayerPicker.types";
import styles from "./BaseLayerPicker.module.css";

/** Material Symbols `map`, for a base layer with no thumbnail. */
const MAP_ICON_PATH =
  "m600-165.54-240-72-139.15 45.61q-20.69 6.85-38.77-5.42Q164-209.62 164-233.31v-462.61q0-14.85 8.35-26.77 8.34-11.92 20.81-16.15L360-794.46l240 72 139.15-45.61q20.69-8.85 38.77 3.84 18.08 12.69 18.08 36v465.69q0 15.23-8.42 27.46-8.43 12.23-22.27 15.46L600-165.54Zm-26-61.38v-450l-188-56.93v450l188 56.93Zm52-2L744-268v-448l-118 39.08v448ZM216-244l118-39.85v-448L216-692v448Zm410-432.92v448-448Zm-292-54.93v448-448Z";

function Thumbnail({ layer }: { layer: BaseLayerDefinition }) {
  const src = baseLayerThumbnail(layer);
  return (
    <span className={styles.thumbnail}>
      {src ? (
        <img src={src} alt="" loading="lazy" draggable={false} />
      ) : (
        <MapIcon d={MAP_ICON_PATH} />
      )}
    </span>
  );
}

/**
 * BaseLayerPicker — a map overlay control for choosing the background map,
 * in the map's bottom-left corner.
 *
 * The button shows a thumbnail of another base layer than the one in use, so
 * it stands out from the map behind it. It opens a row of all base layers,
 * each with a thumbnail and its name. Renders nothing with fewer than two
 * base layers.
 *
 * Place this component **inside** the map container element, like
 * `LayerToggle`. It reads the base layers from `BaseLayersProvider`.
 *
 * @example
 * ```tsx
 * <div ref={mapContainerRef} className={styles.mapContainer}>
 *   <LayerToggle showBaseLayers={false} />
 *   <BaseLayerPicker />
 * </div>
 * ```
 */
export function BaseLayerPicker({
  className,
}: BaseLayerPickerProps): ReactElement | null {
  const { t } = useTranslation();
  const name = useId();
  const optionsId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  // Whether the last press was a pointer: a click on an option closes the
  // row, but arrow keys move through the options and must leave it open.
  const lastPointer = useRef(false);
  // Whether the row was opened with a pointer rather than the keyboard.
  const openedWithPointer = useRef(false);
  const { availableBaseLayers, activeBaseLayerId, setActiveBaseLayer } =
    useMapLayers();

  const active =
    availableBaseLayers.find((l) => l.id === activeBaseLayerId) ??
    availableBaseLayers[0];
  const preview =
    availableBaseLayers.find((l) => l.id !== active?.id) ?? active;

  // Set when closing should hand focus back to the button. Done after the
  // row is gone: a click on an option focuses its radio after the change
  // event, so focusing the button there would be undone.
  const returnFocus = useRef(false);
  const close = (focusButton: boolean) => {
    returnFocus.current = focusButton;
    setOpen(false);
  };

  // Focus the chosen base layer on open, as a radio group does on Tab, and
  // the button again on a close that asked for it. Opened with a pointer, the
  // focus ring stays off, so the chosen map shows only its blue ring.
  useEffect(() => {
    if (open) {
      rootRef.current
        ?.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)
        ?.focus({
          focusVisible: !openedWithPointer.current,
        } as FocusOptions);
    } else if (returnFocus.current) {
      returnFocus.current = false;
      buttonRef.current?.focus();
    }
  }, [open, name]);

  // Close on a press outside.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  if (availableBaseLayers.length < 2 || !active || !preview) return null;

  const label = t("layers.backgroundMaps");

  return (
    <div
      ref={rootRef}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-map-overlay
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          close(true);
        }
      }}
      onBlur={(event) => {
        // Tabbing out of the open row closes it.
        if (open && !rootRef.current?.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      {/* No tooltip: the button has a visible label, and Designsystemet's
          tooltip would replace the aria-label that names the map in use. The
          name starts with the visible label, so speech input finds it. */}
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggleButton}
        aria-label={`${t("layers.baseLayerButton")}: ${active.label}`}
        aria-expanded={open}
        aria-controls={open ? optionsId : undefined}
        onClick={(event) => {
          // A keyboard press clicks with `detail` 0.
          openedWithPointer.current = event.detail > 0;
          setOpen((prev) => !prev);
        }}
      >
        <Thumbnail layer={preview} />
        <span className={styles.toggleButtonText} aria-hidden="true">
          {t("layers.baseLayerButton")}
        </span>
      </button>

      {open && (
        <fieldset
          id={optionsId}
          className={styles.options}
          data-size="sm"
          aria-label={label}
        >
          <div className={styles.optionList}>
            {availableBaseLayers.map((layer) => (
              <label
                key={layer.id}
                className={styles.option}
                onPointerDown={() => (lastPointer.current = true)}
                // A press on a label would move focus to the page before the
                // click lands, and the blur would close the row first.
                onMouseDown={(event) => event.preventDefault()}
              >
                <input
                  type="radio"
                  name={name}
                  value={layer.id}
                  className={styles.radio}
                  checked={layer.id === active.id}
                  onChange={() => {
                    setActiveBaseLayer(layer.id);
                    if (lastPointer.current) close(true);
                  }}
                  onKeyDown={(event) => {
                    lastPointer.current = false;
                    if (event.key === "Enter") {
                      event.preventDefault();
                      close(true);
                    }
                  }}
                />
                <Thumbnail layer={layer} />
                <span className={styles.optionLabel}>{layer.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
