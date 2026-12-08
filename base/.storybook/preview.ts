import type { Preview } from '@storybook/react-vite';
import { themes } from 'storybook/theming';
import StyrbordDecorator from '../storybook/styrbordDecorator';
import { transformSource } from '../storybook/sourceTransform';
import DocsPage from '../storybook/DocsPage/DocsPage';
import { handleHashLinks } from '../storybook/hashLinks';

import '../storybook/storybook-style.scss';

handleHashLinks();

export const globalTypes = {
  locale: {
    name: 'Locale',
    description: 'Internationalization locale',
    toolbar: {
      icon: 'globe',
      items: [
        { value: 'nb-NO', title: 'Norsk bokmål' },
        { value: 'nn-NO', title: 'Norsk nynorsk' },
        { value: 'en-US', title: 'Engelsk' },
      ],
      showName: true,
      dynamicTitle: true,
    },
  },
  colorScheme: {
    name: 'Color scheme',
    description: 'Applies data-color-scheme to the story wrapper',
    toolbar: {
      icon: 'mirror',
      items: [
        { value: 'light', title: 'Light' },
        { value: 'dark', title: 'Dark' },
      ],
      showName: true,
      dynamicTitle: true,
    },
  },
  sizeScale: {
    name: 'Størrelsesskala',
    description: 'Prototype for SAK-1157: dagens størrelsesskala eller forslaget med felles 4 px-skala',
    toolbar: {
      icon: 'ruler',
      items: [
        { value: 'current', title: 'Dagens skala' },
        { value: 'proposal', title: 'Forslag (4 px)' },
      ],
      showName: true,
      dynamicTitle: true,
    },
  },
};

const preview: Preview = {
  parameters: {
    docs: {
      theme: themes.light,
      page: DocsPage,
      // Show each story as written, with its args filled in. See sourceTransform.ts.
      source: { transform: transformSource },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Readme',
          'Endringslogg',
          'Grunnleggende',
          ['Farger', 'Fargesamlinger', 'Typografi', 'Ikoner', 'Illustrasjoner', 'Logo', '*'],
          'Komponenter',
          ['Handlinger', 'Skjema', 'Tilbakemelding', 'Navigasjon', 'Dialoger og popovere', 'Datavisning', 'Layout'],
          'Sideoppsett',
          'Mønstre',
          ['Introduksjon', 'Temaoversikt', 'Skjema', 'Dashbord', 'Sider', '*'],
          'Verktøy',
          'Utgått',
        ],
      },
    },
  },

  tags: ['autodocs'],
  decorators: [StyrbordDecorator],
};

export default preview;
