import * as stories from './Input.stories';

export default {
  ...stories.default,
  title: 'Komponenter/Skjema/Input (Forced Colors)',
  parameters: {
    chromatic: {
      forcedColors: 'active',
    },
  },
  // Only for visual tests. `!autodocs` as well, or the docs page that preview.ts adds would still list it in the sidebar.
  tags: ['test', '!dev', '!autodocs'],
};

export const Preview = stories.Preview;
export const Text = stories.Text;
export const Checkbox = stories.Checkbox;
export const Switch = stories.Switch;
export const Radio = stories.Radio;
