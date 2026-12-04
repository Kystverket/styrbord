import { useCallback, useEffect, useId, useMemo, useState } from "react";
import {
  Checkbox,
  Icon,
  Radio,
  Search,
  SearchClear,
  SearchInput,
} from "@kystverket/styrbord";
import { useMapLayers } from "~/hooks/useMapLayers";
import type { LayerLegend } from "~/utility/layers.types";
import type { LayerMenuItem, LayerToggleProps } from "./LayerToggle.types";
import styles from "./LayerToggle.module.css";
import { MapIcon } from "~/components/shared/MapIcon";
import { useTranslation } from "~/translations";

// ---------------------------------------------------------------------------
// Icon — Material Symbols `layers`
// ---------------------------------------------------------------------------
function LayersIcon({ className }: { className?: string }) {
  return (
    <MapIcon
      className={className}
      size={16}
      d="M480-190.16 176.31-428.77l41.08-33.69L480-256.77l262.61-205.69 41.08 33.69L480-190.16Zm0-167.38L176.31-596.15 480-834.77l303.69 238.62L480-357.54Zm0-232.61Zm0 166 219-172-219-172-219 172 219 172Z"
    />
  );
}

// ---------------------------------------------------------------------------
// Rows
// ---------------------------------------------------------------------------

/** One layer in the menu, from the layer contexts or `extraLayers`. */
interface MenuEntry {
  definition: LayerMenuItem;
  visible: boolean;
  /** Custom and extra layers: listed first, always expanded. */
  pinned: boolean;
  onToggle: () => void;
}

function LegendSwatch({ legend }: { legend: LayerLegend }) {
  return (
    <span
      className={styles.swatchPlate}
      data-color-scheme="light"
      aria-hidden="true"
    >
      <span
        className={styles.swatch}
        style={{ borderColor: legend.lineColor ?? legend.fillColor }}
      >
        <span
          className={styles.swatchFill}
          style={{
            background: legend.fillColor,
            opacity: legend.fillOpacity ?? 1,
          }}
        />
      </span>
    </span>
  );
}

/**
 * Checkbox, optional swatch, then the label over an optional description. The
 * text is a `<label>`, stretched over the whole row in CSS, so clicking
 * anywhere on the row toggles the layer.
 */
function LayerRow({ entry }: { entry: MenuEntry }) {
  const id = useId();
  const { label, description, legend } = entry.definition;
  return (
    <div className={styles.layerItem}>
      <Checkbox
        id={id}
        checked={entry.visible}
        onChange={entry.onToggle}
        aria-labelledby={`${id}-label`}
        aria-describedby={description ? `${id}-description` : undefined}
      />
      <label htmlFor={id} className={styles.rowLabel}>
        {legend && <LegendSwatch legend={legend} />}
        <span className={styles.rowText}>
          <span
            id={`${id}-label`}
            className={description ? styles.rowTitle : undefined}
          >
            {label}
          </span>
          {description && (
            <span id={`${id}-description`} className={styles.description}>
              {description}
            </span>
          )}
        </span>
      </label>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

interface LayerGroup {
  category: string;
  entries: MenuEntry[];
}

/**
 * LayerToggle — a map overlay control that lets users turn map layers
 * on and off.
 *
 * Place this component **inside** the map container element (the same
 * `<div>` whose ref is `mapContainerRef`) so it is positioned over the
 * map. It reads all available layers from `useMapLayers`.
 *
 * The panel lists, in order:
 * 1. Custom layers (from `CustomLayersProvider`), grouped by category and
 *    always expanded. Layers with a `legend` or `description` — such as
 *    GeoJSON layers from `createSimpleLayer` — show a colour swatch and a
 *    second line.
 * 2. The built-in and WMS layers that are on ("Aktive kartlag"), with their
 *    group as a second line, so they can be turned off in one place.
 * 3. Background maps, as radio buttons, when more than one is available
 *    and `showBaseLayers` is on. `GeoJsonViewer` and `GeoJsonEditor` turn it
 *    off and show a `BaseLayerPicker` instead.
 * 4. Built-in and WMS catalog layers, in collapsible groups; a group with
 *    layers on shows how many in a badge.
 *
 * @example
 * ```tsx
 * <div ref={mapContainerRef} className={styles.mapContainer}>
 *   <LayerToggle />
 * </div>
 * ```
 */
export function LayerToggle({
  className,
  defaultOpen = false,
  extraLayers,
  showBaseLayers = true,
}: LayerToggleProps) {
  const { t } = useTranslation();
  const baseLayerName = useId();
  const [open, setOpen] = useState(defaultOpen);
  const [filter, setFilter] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const {
    allLayers,
    toggleLayer,
    availableBaseLayers,
    activeBaseLayerId,
    setActiveBaseLayer,
  } = useMapLayers();

  const showBaseLayerGroup = showBaseLayers && availableBaseLayers.length > 1;

  const toggleGroup = useCallback((group: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(group)) {
        next.delete(group);
      } else {
        next.add(group);
      }
      return next;
    });
  }, []);

  const normalizedFilter = filter.trim().toLowerCase();

  // Filter base layers
  const filteredBaseLayers = useMemo(() => {
    if (!normalizedFilter) return availableBaseLayers;
    return availableBaseLayers.filter((bl) =>
      bl.label.toLowerCase().includes(normalizedFilter),
    );
  }, [availableBaseLayers, normalizedFilter]);

  // Group layers by category, applying filter. Pinned layers (custom and
  // `extraLayers`) are kept apart from built-in/WMS ones: they are the
  // application's own data and are listed first, always expanded.
  const { pinnedGroups, otherGroups, otherEntries } = useMemo(() => {
    const menuEntries: MenuEntry[] = [
      ...(extraLayers ?? []).map(
        ({ visible, onToggle, ...definition }): MenuEntry => ({
          definition,
          visible,
          pinned: true,
          onToggle,
        }),
      ),
      ...allLayers.map(
        (entry): MenuEntry => ({
          definition: entry.definition,
          visible: entry.visible,
          pinned: entry.origin === "custom",
          onToggle: () => toggleLayer(entry.definition.id),
        }),
      ),
    ];
    const matchesFilter = ({ label, description }: LayerMenuItem) =>
      !normalizedFilter ||
      label.toLowerCase().includes(normalizedFilter) ||
      !!description?.toLowerCase().includes(normalizedFilter);

    const pinned = new Map<string, MenuEntry[]>();
    const other = new Map<string, MenuEntry[]>();
    const others: MenuEntry[] = [];
    for (const entry of menuEntries) {
      const category = entry.definition.category ?? t("layers.defaultCategory");
      if (!entry.pinned) {
        // For the active section: unfiltered, with the group as second line.
        others.push({
          ...entry,
          definition: { ...entry.definition, description: category },
        });
      }
      if (!matchesFilter(entry.definition)) continue;
      const target = entry.pinned ? pinned : other;
      target.set(category, [...(target.get(category) ?? []), entry]);
    }
    const toGroups = (groups: Map<string, MenuEntry[]>): LayerGroup[] =>
      Array.from(groups, ([category, entries]) => ({ category, entries }));
    return {
      pinnedGroups: toGroups(pinned),
      otherGroups: toGroups(other),
      otherEntries: others,
    };
  }, [allLayers, extraLayers, normalizedFilter, t, toggleLayer]);

  // The active section lists the built-in and WMS layers that are on, so
  // they can be found and turned off without opening their groups. A layer
  // turned off there keeps its row until the panel closes: the row does not
  // vanish under the pointer, focus stays put, and it is one click to undo.
  const [heldIds, setHeldIds] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    if (!open) {
      setHeldIds((prev) => (prev.size ? new Set() : prev));
      return;
    }
    const visibleIds = otherEntries
      .filter((e) => e.visible)
      .map((e) => e.definition.id);
    setHeldIds((prev) =>
      visibleIds.every((id) => prev.has(id))
        ? prev
        : new Set([...prev, ...visibleIds]),
    );
  }, [open, otherEntries]);
  const activeEntries = otherEntries.filter(
    (e) => e.visible || heldIds.has(e.definition.id),
  );
  // Hidden while searching: the groups open up then and show the same rows.
  const showActive = !normalizedFilter && activeEntries.length > 0;

  // When a filter is active, expand all groups so results are visible
  const isGroupExpanded = (group: string) =>
    normalizedFilter !== "" || expandedGroups.has(group);

  const rootClassName = [styles.root, className].filter(Boolean).join(" ");

  const showBaseGroup = showBaseLayerGroup && filteredBaseLayers.length > 0;
  const sectionCount =
    pinnedGroups.length +
    otherGroups.length +
    (showBaseGroup ? 1 : 0) +
    (showActive ? 1 : 0);
  // A lone group of layers needs no heading — there is nothing to tell apart.
  const showHeadings = sectionCount > 1;

  if (allLayers.length === 0 && !extraLayers?.length && !showBaseLayerGroup) {
    return null;
  }

  return (
    <div className={rootClassName} data-map-overlay>
      <button
        type="button"
        className={styles.toggleButton}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? t("layers.hide") : t("layers.show")}
        title={open ? t("layers.hide") : t("layers.show")}
      >
        <LayersIcon className={styles.toggleButtonIcon} />
        {t("layers.toggleButtonLabel")}
      </button>

      {open && (
        <div className={styles.panel} role="group" data-size="sm">
          <div className={styles.filterWrapper}>
            <Search>
              <SearchInput
                aria-label={t("layers.filterAriaLabel")}
                placeholder={t("layers.searchPlaceholder")}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
              {/* Labelled from kart's own texts, so it does not depend on the
                  app also wrapping Styrbord's translations. */}
              <SearchClear aria-label={t("layers.clearFilter")} />
            </Search>
          </div>

          <div className={styles.panelBody}>
            {sectionCount === 0 ? (
              <div className={styles.emptyMessage}>
                {normalizedFilter
                  ? t("layers.noResults")
                  : t("layers.noLayersAvailable")}
              </div>
            ) : (
              <>
                {pinnedGroups.map(({ category, entries }) => (
                  <section
                    key={`pinned-${category}`}
                    className={styles.section}
                  >
                    {showHeadings && (
                      <div className={styles.sectionHeading}>{category}</div>
                    )}
                    {entries.map((entry) => (
                      <LayerRow key={entry.definition.id} entry={entry} />
                    ))}
                  </section>
                ))}

                {showActive && (
                  <section className={styles.section}>
                    <div className={styles.sectionHeading}>
                      {t("layers.activeLayers")}
                    </div>
                    {activeEntries.map((entry) => (
                      <LayerRow key={entry.definition.id} entry={entry} />
                    ))}
                  </section>
                )}

                {showBaseGroup && (
                  <section className={styles.section}>
                    <div className={styles.sectionHeading}>
                      {t("layers.backgroundMaps")}
                    </div>
                    {filteredBaseLayers.map((bl) => (
                      <div key={bl.id} className={styles.layerItem}>
                        <Radio
                          label={bl.label}
                          name={baseLayerName}
                          value={bl.id}
                          checked={bl.id === activeBaseLayerId}
                          onChange={() => setActiveBaseLayer(bl.id)}
                        />
                      </div>
                    ))}
                  </section>
                )}

                {otherGroups.map(({ category, entries }) => {
                  const expanded = !showHeadings || isGroupExpanded(category);
                  const activeCount = entries.filter((e) => e.visible).length;
                  return (
                    <section
                      key={`other-${category}`}
                      className={styles.section}
                    >
                      {showHeadings && (
                        <button
                          type="button"
                          className={`${styles.sectionHeading} ${styles.groupToggle}`}
                          onClick={() => toggleGroup(category)}
                          aria-expanded={expanded}
                        >
                          <span
                            className={styles.chevron}
                            data-expanded={expanded}
                          >
                            <Icon material="keyboard_arrow_down" size="sm" />
                          </span>
                          <span className={styles.groupName}>{category}</span>
                          {/* Only groups with layers on get a badge, so the
                              few that matter stand out. Counts of filtered
                              lists would mislead. */}
                          {!normalizedFilter && activeCount > 0 && (
                            <span className={styles.activeBadge}>
                              {activeCount}
                              <span className={styles.visuallyHidden}>
                                {" "}
                                {t(
                                  activeCount === 1
                                    ? "layers.activeOne"
                                    : "layers.active",
                                )}
                              </span>
                            </span>
                          )}
                        </button>
                      )}
                      {expanded && (
                        <div
                          className={
                            showHeadings ? styles.groupBody : undefined
                          }
                        >
                          {entries.map((entry) => (
                            <LayerRow key={entry.definition.id} entry={entry} />
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
