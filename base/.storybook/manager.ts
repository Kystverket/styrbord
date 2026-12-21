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
  ' :root { --ds-border-radius-default: 0.25rem; --ds-border-radius-md: 0.25rem; --ds-font-size-3: 0.875rem; --ds-font-weight-regular: 300; --ds-font-weight-medium: 500; --ds-font-weight-semibold: 700; --ds-font-family: Museo sans; --ds-size-2: 0.5rem; --ds-border-width-focus: 3px; }';
document.head.append(tokenStyle);

// Storybook names the category toggles "Collapse"/"Expand", which hides the category name from screen readers, and
// shows the same text as a tooltip that is not linked to the toggle. React sets both again on every toggle, so keep
// watching. Change the text node's value, not the node: React keeps a reference to it.
const rootToggle = '[data-action="collapse-root"]';
const tooltipText: Record<string, string> = { Collapse: 'Lukk', Expand: 'Åpne' };
const fixRootToggles = () => {
  for (const toggle of document.querySelectorAll(`${rootToggle}[aria-label]`)) {
    toggle.removeAttribute('aria-label');
  }
  if (!document.querySelector(`${rootToggle}:is(:hover, :focus-visible)`)) return;
  for (const tooltip of document.querySelectorAll('[role="tooltip"]')) {
    const walker = document.createTreeWalker(tooltip, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      if (text.nodeValue && text.nodeValue in tooltipText) text.nodeValue = tooltipText[text.nodeValue];
    }
  }
};
new MutationObserver(fixRootToggles).observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true,
  attributeFilter: ['aria-label'],
});

// Storybook takes the menu items out of the tab order and moves a highlight with the arrow keys instead, without moving
// focus: screen readers announce nothing, the arrows start from the last highlight rather than from where focus is, and
// Enter opens the highlighted item. Make every item a Tab stop, as in Designsystemet's own menu, and keep the tree's
// keys away from Storybook so the focused element handles them. The menu itself then needs no Tab stop of its own; -1
// still lets Storybook focus it as a landmark.
const menu = '#storybook-explorer-menu';
const skipLinkText: Record<string, string> = {
  'Skip to content': 'Hopp til innhold',
  'Skip to sidebar': 'Hopp til menyen',
};
const fixMenu = () => {
  const menuElement = document.querySelector(menu);
  if (menuElement?.getAttribute('tabindex') === '0') menuElement.setAttribute('tabindex', '-1');
  for (const item of document.querySelectorAll(`${menu} :is(a, button)[tabindex="-1"]`)) {
    item.setAttribute('tabindex', '0');
  }
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    const text = link.firstChild;
    if (text?.nodeType === Node.TEXT_NODE && text.nodeValue && text.nodeValue in skipLinkText) {
      text.nodeValue = skipLinkText[text.nodeValue];
    }
  }
};
new MutationObserver(fixMenu).observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true,
  attributeFilter: ['tabindex'],
});
document.addEventListener(
  'keydown',
  (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.closest(menu)) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', ' '].includes(event.key)) return;
    event.stopPropagation();
    const expanded = target.getAttribute('aria-expanded');
    if ((event.key === 'ArrowRight' && expanded === 'false') || (event.key === 'ArrowLeft' && expanded === 'true')) {
      target.click();
    }
  },
  true,
);

// The skip links point at elements that cannot take focus, so focus stayed where it was. Move it there; into the
// preview iframe when the target holds one, so the next Tab lands in the story.
document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
  const target = link && document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!target) return;
  const focusTarget = target.querySelector('iframe') ?? target;
  if (!focusTarget.hasAttribute('tabindex') && focusTarget.tabIndex < 0) focusTarget.setAttribute('tabindex', '-1');
  event.preventDefault();
  focusTarget.focus();
});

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
