import { colors } from '@kystverket/styrbord-tokens/colors';
import { addons } from 'storybook/manager-api';
import {
  defaultConfig,
  deprecatedBadge,
  preReleaseBadge,
  type TagBadgeParameters,
} from 'storybook-addon-tag-badges/manager-helpers';
import StyrbordTheme from './StyrbordTheme';

// manager-head.html cannot import the tokens, and the manager does not load kystverket.css. Expose the light colour
// tokens on :root under the same names kystverket.css uses, so the CSS there can write var(--ds-color-*).
const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const tokenStyle = document.createElement('style');
tokenStyle.textContent = `:root { ${Object.entries(colors.light)
  .flatMap(([family, values]) =>
    Object.entries(values).map(([key, value]) => `--ds-color-${family}-${kebab(key)}: ${value};`),
  )
  .join(' ')} }`;
// Only colours are exported as JS. These are the resolved values from kystverket.css at the default size.
// The font itself is declared in manager-head.html.
tokenStyle.textContent +=
  ' :root { --ds-border-radius-default: 0.25rem; --ds-border-radius-md: 0.25rem; --ds-font-size-3: 0.875rem; --ds-font-weight-regular: 300; --ds-font-weight-medium: 500; --ds-font-weight-semibold: 700; --ds-font-family: Museo sans; --ds-size-2: 0.5rem; }';
document.head.append(tokenStyle);

// The top-level categories (Foundations, Components, …) are headings, not folders, so they always stay open. Storybook
// has no setting for that: stop the click on their toggle before it reaches React. Enter and Space end up here too,
// since Storybook leaves those to the button's native click. The arrow is hidden in manager-head.html.
document.addEventListener(
  'click',
  (event) => {
    if (event.target instanceof Element && event.target.closest('[data-action="collapse-root"]')) {
      event.stopPropagation();
    }
  },
  true,
);

// To a screen reader the toggle would still be a "Collapse" button that does nothing. Turn each category into a level-3
// heading under the sidebar's "Stories" h2: the button is disabled (out of the tab order) and made presentational,
// which only holds without global ARIA attributes, hence the removed aria-label. Storybook renders these again when
// the sidebar changes (search, filters), so watch for new ones.
const toHeadings = () => {
  for (const toggle of document.querySelectorAll<HTMLButtonElement>('[data-action="collapse-root"]:not([disabled])')) {
    toggle.disabled = true;
    toggle.setAttribute('role', 'none');
    toggle.removeAttribute('aria-label');
    toggle.removeAttribute('aria-expanded');
    toggle.parentElement?.setAttribute('role', 'heading');
    toggle.parentElement?.setAttribute('aria-level', '3');
  }
};
new MutationObserver(toHeadings).observe(document.body, { childList: true, subtree: true });

// storybook-addon-tag-badges 3.x only reads `style`; it ignores the old `bgColor`/`fgColor`. These follow Styrbord's
// Tag in its outline variant: --ds-border-radius-md instead of the addon's pill shape, and a 1px border (the addon
// draws it as an inset box-shadow from borderColor).
const badgeStyle = (background: string, color: string, border: string) => ({
  backgroundColor: background,
  color,
  borderColor: border,
  borderRadius: 'var(--ds-border-radius-md)',
  fontWeight: 'var(--ds-font-weight-medium)',
});

addons.setConfig({
  theme: StyrbordTheme,
  sidebar: {
    filters: {
      // A component with a docs page shows its examples there (DocsPage), so the sidebar links only to the page.
      // Stories without one stay listed, or they could not be reached at all.
      patterns: (item) => item.type !== 'story' || !item.tags?.includes('autodocs'),
    },
  },
  tagBadges: [
    {
      tags: 'beta',
      badge: {
        text: 'Beta',
        style: badgeStyle(colors.light.sol.surfaceTinted, colors.light.sol.textDefault, colors.light.sol.borderSubtle),
      },
      display: {
        sidebar: ['component', 'docs'],
        toolbar: false,
      },
    },
    {
      tags: 'experimental',
      badge: {
        text: 'Eksperimentell',
        style: badgeStyle(
          colors.light.lyng.surfaceTinted,
          colors.light.lyng.textDefault,
          colors.light.lyng.borderSubtle,
        ),
      },
      display: {
        sidebar: ['component', 'docs'],
        toolbar: false,
      },
    },
    // Where a component comes from (`ds`, `ds-override`, `kyv`) is not marked in the sidebar, only on its docs page.
    // Place the default config after your custom matchers. Left out: `deprecated`, since those components already sit
    // under the Utgått heading in the sidebar, and the pre-release badge, which also matches `beta` and
    // `experimental` and puts them in the toolbar.
    ...defaultConfig.filter((config) => config !== deprecatedBadge && config !== preReleaseBadge),
  ] satisfies TagBadgeParameters,
});
