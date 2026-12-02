import { addons } from 'storybook/manager-api';
import { defaultConfig, type TagBadgeParameters } from 'storybook-addon-tag-badges/manager-helpers';
import StyrbordTheme from './StyrbordTheme';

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
      tags: 'ds-override',
      badge: {
        text: '🌈+⚓',
        bgColor: '#ffffff',
        fgColor: '#4aa4e7',
      },
      display: {
        sidebar: ['component', 'docs'],
        toolbar: false,
      },
    },
    {
      tags: 'ds',
      badge: {
        text: '🌈',
        bgColor: '#ffffff',
        fgColor: '#e7a44a',
      },
      display: {
        sidebar: ['component', 'docs'],
        toolbar: false,
      },
    },
    {
      tags: 'beta',
      badge: {
        text: '🔥 beta',
        bgColor: '#FFBBBB',
        fgColor: '#800000',
      },
      display: {
        sidebar: ['component', 'group', 'docs'],
        toolbar: false,
      },
    },
    {
      tags: 'kyv',
      badge: {
        text: '⚓',
        bgColor: 'transparent',
        fgColor: '#000667',
      },
      display: {
        sidebar: ['component', 'docs'],
        toolbar: false,
      },
    },
    {
      tags: 'deprecated',
      badge: {
        text: 'Deprecated',
        bgColor: '#ff00ff',
        fgColor: '#ffffff',
      },
      display: {
        sidebar: ['component', 'docs'],
        toolbar: false,
      },
    },
    // Place the default config after your custom matchers.
    ...defaultConfig,
  ] satisfies TagBadgeParameters,
});
