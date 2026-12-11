import { useEffect, useRef, type ReactNode } from "react";
import { Tooltip } from "@kystverket/styrbord";
import type { FeatureCollection } from "geojson";
import styles from "./GeoJsonEditor.module.css";
import type { DrawMode } from "./GeoJsonEditor.types";
import { useTranslation } from "~/translations";
import { hideTooltip } from "~/utility/hideTooltip";
import { MapIcon } from "~/components/shared/MapIcon";
import { enableRovingFocus } from "~/utility/rovingFocus";

// ---------------------------------------------------------------------------
// SVG Icons (inline to avoid external dependency)
// ---------------------------------------------------------------------------

// Material Symbols (outlined, weight 300, 20px) as drawn in the Figma
// "Oppdatering i kart" sketch, through MapIcon so they share its stroke.

const PointIcon = () => (
  <MapIcon
    viewBox="0 0 20 20"
    d="M6.76124 13.2387C5.86485 12.3423 5.41665 11.2628 5.41665 9.99999C5.41665 8.73721 5.86485 7.65762 6.76124 6.76124C7.65763 5.86485 8.73721 5.41665 9.99999 5.41665C11.2628 5.41665 12.3424 5.86485 13.2387 6.76124C14.1351 7.65762 14.5833 8.73721 14.5833 9.99999C14.5833 11.2628 14.1351 12.3423 13.2387 13.2387C12.3424 14.1351 11.2628 14.5833 9.99999 14.5833C8.73721 14.5833 7.65763 14.1351 6.76124 13.2387ZM12.4792 12.4792C13.1597 11.7986 13.5 10.9722 13.5 9.99999C13.5 9.02776 13.1597 8.20138 12.4792 7.52082C11.7986 6.84026 10.9722 6.49999 9.99999 6.49999C9.02777 6.49999 8.20138 6.84026 7.52082 7.52082C6.84026 8.20138 6.49999 9.02776 6.49999 9.99999C6.49999 10.9722 6.84026 11.7986 7.52082 12.4792C8.20138 13.1597 9.02777 13.5 9.99999 13.5C10.9722 13.5 11.7986 13.1597 12.4792 12.4792Z"
  />
);

const LineIcon = () => (
  <MapIcon
    viewBox="0 0 20 20"
    d="M3.0625 14.774L2.32062 14.0321L8.03208 8.32063L11.3029 11.5706L16.859 5.27896L17.6954 5.97438L11.3815 13.1537L8.03208 9.80437L3.0625 14.774Z"
  />
);

const PolygonIcon = () => (
  <MapIcon
    viewBox="0 0 20 20"
    d="M6.22269 15.8153H13.7981L16.4566 8.11006L9.99998 3.66298L3.54331 8.11006L6.22269 15.8153ZM5.44394 16.8986L2.24831 7.68714L9.99998 2.36339L17.7516 7.68714L14.556 16.8986H5.44394Z"
  />
);

const RectangleIcon = () => (
  <MapIcon d="M116-212v-536h728v536H116Zm52-52h624v-432H168v432Zm0 0v-432 432Z" />
);

const SelectIcon = () => (
  <MapIcon
    viewBox="0 0 20 20"
    d="M4.75645 16.5834C4.38131 16.5834 4.06423 16.4539 3.8052 16.1948C3.54617 15.9358 3.41666 15.6187 3.41666 15.2436V4.7565C3.41666 4.37567 3.54513 4.05372 3.80208 3.79067C4.05902 3.52747 4.37715 3.40282 4.75645 3.41671H11.7404L10.6571 4.50004H4.75645C4.69229 4.50004 4.63354 4.52678 4.5802 4.58025C4.52673 4.63358 4.49999 4.69233 4.49999 4.7565V15.2436C4.49999 15.3078 4.52673 15.3665 4.5802 15.4198C4.63354 15.4733 4.69229 15.5 4.75645 15.5H15.2435C15.3077 15.5 15.3665 15.4733 15.4198 15.4198C15.4733 15.3665 15.5 15.3078 15.5 15.2436V9.31088L16.5833 8.22754V15.2436C16.5833 15.6187 16.4538 15.9358 16.1948 16.1948C15.9358 16.4539 15.6187 16.5834 15.2435 16.5834H4.75645ZM8.41666 11.5834V9.07692L15.6956 1.79817C15.8109 1.68275 15.9321 1.60233 16.0594 1.55692C16.1865 1.5115 16.3197 1.48879 16.4592 1.48879C16.6004 1.48879 16.7362 1.5115 16.8667 1.55692C16.9972 1.60233 17.1171 1.67858 17.2262 1.78567L18.1698 2.70838C18.2905 2.82379 18.3762 2.94907 18.4271 3.08421C18.4778 3.21935 18.5031 3.36011 18.5031 3.5065C18.5031 3.65289 18.479 3.79157 18.4306 3.92254C18.3823 4.05352 18.3007 4.17546 18.1858 4.28838L10.8829 11.5834H8.41666ZM9.49999 10.5H10.4344L15.6073 5.32692L15.1506 4.84942L14.6571 4.37671L9.49999 9.53379V10.5Z"
  />
);

const DeleteIcon = () => (
  <MapIcon
    viewBox="0 0 20 20"
    d="M6.75646 16.5834C6.38674 16.5834 6.07097 16.4525 5.80917 16.1909C5.5475 15.9291 5.41667 15.6133 5.41667 15.2436V5.50003H4.41667V4.4167H8V3.51295H12V4.4167H15.5833V5.50003H14.5833V15.2346C14.5833 15.6199 14.4538 15.941 14.1948 16.198C13.9358 16.4549 13.6187 16.5834 13.2435 16.5834H6.75646ZM13.5 5.50003H6.5V15.2436C6.5 15.3184 6.52403 15.3799 6.57208 15.428C6.62014 15.476 6.6816 15.5 6.75646 15.5H13.2435C13.3077 15.5 13.3665 15.4733 13.4198 15.4198C13.4733 15.3665 13.5 15.3077 13.5 15.2436V5.50003ZM8.33667 14H9.41979V7.00003H8.33667V14ZM10.5802 14H11.6633V7.00003H10.5802V14Z"
  />
);

const DirectionalPointIcon = () => (
  <MapIcon d="m325.08-325.08 240.15-69.69 69.69-240.15-240.15 69.69-69.69 240.15Zm154.83-114.61q-16.83 1-28.52-11.29-11.7-12.28-11.7-29.11t11.79-28.52q11.78-11.7 28.61-11.7t28.52 11.79q11.7 11.78 11.7 28.61t-11.79 28.52q-11.78 11.7-28.61 11.7Zm.43 323.69q-75.11 0-141.48-28.42-66.37-28.42-116.18-78.21-49.81-49.79-78.25-116.09Q116-405.01 116-480.39q0-75.38 28.42-141.25t78.21-115.68q49.79-49.81 116.09-78.25Q405.01-844 480.39-844q75.38 0 141.25 28.42t115.68 78.21q49.81 49.79 78.25 115.85Q844-555.45 844-480.34q0 75.11-28.42 141.48-28.42 66.37-78.21 116.18-49.79 49.81-115.85 78.25Q555.45-116 480.34-116Zm-.11-52q130.15 0 220.96-91.04Q792-350.07 792-480.23q0-130.15-91.04-220.96Q609.93-792 479.77-792q-130.15 0-220.96 91.04Q168-609.93 168-479.77q0 130.15 91.04 220.96Q350.07-168 480.23-168ZM480-480Z" />
);

const ImportIcon = () => (
  <MapIcon
    viewBox="0 0 20 20"
    d="M9.45833 12.8237V5.49033L7.38312 7.56554L6.60895 6.80763L9.99999 3.41659L13.391 6.80763L12.6169 7.56554L10.5417 5.49033V12.8237H9.45833ZM5.75062 15.5833C5.3752 15.5833 5.05902 15.4537 4.80208 15.1947C4.54513 14.9357 4.41666 14.6186 4.41666 14.2435V12.9839H5.49999V14.2435C5.49999 14.3076 5.52673 14.3664 5.5802 14.4197C5.63353 14.4732 5.69228 14.4999 5.75645 14.4999H14.2435C14.3077 14.4999 14.3665 14.4732 14.4198 14.4197C14.4733 14.3664 14.5 14.3076 14.5 14.2435V12.9839H15.5833V14.2435C15.5833 14.6186 15.4537 14.9357 15.1946 15.1947C14.9354 15.4537 14.6181 15.5833 14.2427 15.5833H5.75062Z"
  />
);

// ---------------------------------------------------------------------------
// Icons map
// ---------------------------------------------------------------------------

const MODE_ICONS: Record<DrawMode, () => ReactNode> = {
  point: PointIcon,
  linestring: LineIcon,
  polygon: PolygonIcon,
  rectangle: RectangleIcon,
  "directional-point": DirectionalPointIcon,
};

const MODE_LABEL_KEYS: Record<DrawMode, string> = {
  point: "drawMode.point",
  linestring: "drawMode.linestring",
  polygon: "drawMode.polygon",
  rectangle: "drawMode.rectangle",
  "directional-point": "drawMode.directionalPoint",
};

// ---------------------------------------------------------------------------
// GeoJSON file import helper
// ---------------------------------------------------------------------------

export type ImportErrorReason =
  | "invalid-json"
  | "not-geojson"
  | "empty-collection";

type ParseResult =
  | { ok: true; data: FeatureCollection }
  | { ok: false; reason: ImportErrorReason; detail: string };

function parseGeoJsonFile(text: string): ParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (e) {
    return {
      ok: false,
      reason: "invalid-json",
      detail: e instanceof Error ? e.message : String(e),
    };
  }

  if (typeof parsed !== "object" || parsed === null) {
    return {
      ok: false,
      reason: "not-geojson",
      detail: `Expected a JSON object but got ${parsed === null ? "null" : typeof parsed}`,
    };
  }

  const obj = parsed as Record<string, unknown>;

  if (obj.type === "FeatureCollection" && Array.isArray(obj.features)) {
    const fc = obj as unknown as FeatureCollection;
    if (fc.features.length === 0) {
      return {
        ok: false,
        reason: "empty-collection",
        detail: "FeatureCollection contains no features",
      };
    }
    return { ok: true, data: fc };
  }

  if (obj.type === "Feature" && obj.geometry) {
    return {
      ok: true,
      data: {
        type: "FeatureCollection",
        features: [obj as unknown as FeatureCollection["features"][number]],
      },
    };
  }

  // Bare Geometry object — wrap it
  if (
    typeof obj.type === "string" &&
    (obj.coordinates || obj.geometries) &&
    !obj.features
  ) {
    return {
      ok: true,
      data: {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            properties: {},
            geometry:
              obj as unknown as FeatureCollection["features"][number]["geometry"],
          },
        ],
      },
    };
  }

  return {
    ok: false,
    reason: "not-geojson",
    detail: `Unrecognised GeoJSON type: ${typeof obj.type === "string" ? obj.type : "(missing)"}`,
  };
}

// ---------------------------------------------------------------------------
// Toolbar
// ---------------------------------------------------------------------------

interface GeoJsonEditorToolbarProps {
  modes: DrawMode[];
  activeMode: string;
  hasSelection: boolean;
  deletable: boolean;
  editable: boolean;
  onSetMode: (mode: string) => void;
  onDelete: () => void;
  onImport: (data: FeatureCollection) => void;
  onImportError?: (reason: ImportErrorReason, detail: string) => void;
}

export function GeoJsonEditorToolbar({
  modes,
  activeMode,
  hasSelection,
  deletable,
  editable,
  onSetMode,
  onDelete,
  onImport,
  onImportError,
}: GeoJsonEditorToolbarProps) {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  // One tab stop for the whole toolbar; the arrow keys move within it.
  useEffect(() => {
    if (!toolbarRef.current) return;
    return enableRovingFocus(toolbarRef.current);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result;
      if (typeof text !== "string") return;

      const result = parseGeoJsonFile(text);
      if (result.ok) {
        onImport(result.data);
      } else {
        console.warn(
          `GeoJsonEditor: import failed (${result.reason}) — ${result.detail}`,
        );
        onImportError?.(result.reason, result.detail);
      }
    };
    reader.onerror = () => {
      const detail = reader.error?.message ?? "Unknown read error";
      console.warn(`GeoJsonEditor: failed to read file — ${detail}`);
      onImportError?.("invalid-json", detail);
    };
    reader.readAsText(file);

    // Reset so re-selecting the same file triggers onChange again
    e.target.value = "";
  };

  // data-size="sm" goes on each button, not the toolbar: Designsystemet sizes a
  // tooltip from the closest [data-size], and on the toolbar it would also
  // shrink the --ds-size-* gaps between the buttons.
  return (
    <div
      ref={toolbarRef}
      role="toolbar"
      aria-orientation="vertical"
      aria-label={t("toolbar.label")}
      className={styles.toolbar}
      data-map-overlay
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".geojson,.json,application/geo+json,application/json"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {(modes.length > 0 || editable || (deletable && hasSelection)) && (
        <div className={styles.toolbarGroup}>
          {modes.map((mode) => {
            const Icon = MODE_ICONS[mode];
            const isActive = activeMode === mode;
            return (
              <Tooltip
                key={mode}
                content={t(MODE_LABEL_KEYS[mode])}
                placement="right"
              >
                <button
                  type="button"
                  data-size="sm"
                  aria-label={t(MODE_LABEL_KEYS[mode])}
                  aria-pressed={isActive}
                  data-icon-surface={isActive ? "filled" : undefined}
                  className={[styles.toolbarButton, isActive && styles.active]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => onSetMode(isActive ? "static" : mode)}
                >
                  <Icon />
                </button>
              </Tooltip>
            );
          })}

          {modes.length > 0 && (editable || (deletable && hasSelection)) && (
            <div className={styles.toolbarDivider} />
          )}

          {editable && (
            <Tooltip content={t("toolbar.select")} placement="right">
              <button
                type="button"
                data-size="sm"
                aria-label={t("toolbar.select")}
                aria-pressed={activeMode === "select"}
                data-icon-surface={
                  activeMode === "select" ? "filled" : undefined
                }
                className={[
                  styles.toolbarButton,
                  activeMode === "select" && styles.active,
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() =>
                  onSetMode(activeMode === "select" ? "static" : "select")
                }
              >
                <SelectIcon />
              </button>
            </Tooltip>
          )}

          {deletable && hasSelection && (
            <Tooltip content={t("toolbar.delete")} placement="right">
              <button
                type="button"
                data-size="sm"
                aria-label={t("toolbar.delete")}
                className={[styles.toolbarButton, styles.danger].join(" ")}
                onClick={() => {
                  hideTooltip();
                  onDelete();
                }}
              >
                <DeleteIcon />
              </button>
            </Tooltip>
          )}
        </div>
      )}

      <div className={styles.toolbarGroup}>
        <Tooltip content={t("toolbar.import")} placement="right">
          <button
            type="button"
            data-size="sm"
            aria-label={t("toolbar.import")}
            className={styles.toolbarButton}
            onClick={() => fileInputRef.current?.click()}
          >
            <ImportIcon />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}
