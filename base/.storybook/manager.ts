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
  ' :root { --ds-border-radius-default: 0.25rem; --ds-border-radius-md: 0.25rem; --ds-font-size-2: 0.8125rem; --ds-font-size-3: 0.875rem; --ds-font-weight-regular: 300; --ds-font-weight-medium: 500; --ds-font-weight-semibold: 700; --ds-font-family: Museo sans; --ds-size-2: 0.5rem; --ds-border-width-focus: 3px; }';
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

// The arrow keys move Storybook's highlight through the tree without moving focus (focus sits on the menu, or on the
// page once Storybook blurs a category toggle), so the highlight is all a keyboard user sees. Storybook marks it with a
// background from a rule we cannot target: mark the item instead, and manager-head.html gives it the focus ring. Only
// while the keyboard is in use and no other element shows its own focus, or there would be two rings.
let usingKeyboard = false;
const markHighlight = () => {
  const tree = document.getElementById('storybook-explorer-tree');
  const refId = tree?.getAttribute('data-highlighted-ref-id');
  const itemId = tree?.getAttribute('data-highlighted-item-id');
  const focused = document.activeElement;
  const item =
    tree && refId && itemId
      ? tree.querySelector(`[data-ref-id="${CSS.escape(refId)}"][data-item-id="${CSS.escape(itemId)}"]`)
      : null;
  const focusIsElsewhere =
    focused && focused !== document.body && focused.id !== 'storybook-explorer-menu' && !item?.contains(focused);
  const marked = usingKeyboard && !focusIsElsewhere ? item : null;
  for (const element of document.querySelectorAll('[data-keyboard-highlight]')) {
    if (element !== marked) element.removeAttribute('data-keyboard-highlight');
  }
  if (marked && !marked.hasAttribute('data-keyboard-highlight')) marked.setAttribute('data-keyboard-highlight', '');
};
document.addEventListener('keydown', (event) => {
  if (['Tab', 'ArrowUp', 'ArrowDown'].includes(event.key)) usingKeyboard = true;
});
document.addEventListener('pointerdown', () => {
  usingKeyboard = false;
  markHighlight();
});
document.addEventListener('focusin', markHighlight);
document.addEventListener('focusout', () => requestAnimationFrame(markHighlight));
new MutationObserver(markHighlight).observe(document.body, {
  childList: true,
  subtree: true,
  attributeFilter: ['data-highlighted-item-id'],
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
