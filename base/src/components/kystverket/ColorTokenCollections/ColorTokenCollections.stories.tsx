import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  styrbordPaletteColors,
  styrbordSemanticColors,
  type StyrbordPaletteColor,
  type StyrbordSemanticColor,
} from '@kystverket/styrbord-tokens/colors';

/** `focus` only has `inner`/`outer`, none of the tokens below, so it is not a collection to preview. */
type DataColor = Exclude<StyrbordSemanticColor, 'focus'> | StyrbordPaletteColor;
type DataColorSchemes = 'light' | 'dark';

type StoryArgs = {
  dataColor: DataColor;
  /** Leave unset to follow the page (the toolbar in Canvas, the light/dark switch on the docs page). */
  dataColorScheme?: DataColorSchemes;
};

const TOKENS = [
  '--ds-color-background-default',
  '--ds-color-background-tinted',
  '--ds-color-surface-default',
  '--ds-color-surface-tinted',
  '--ds-color-surface-hover',
  '--ds-color-surface-active',
  '--ds-color-border-subtle',
  '--ds-color-border-default',
  '--ds-color-border-strong',
  '--ds-color-text-subtle',
  '--ds-color-text-default',
  '--ds-color-base-default',
  '--ds-color-base-hover',
  '--ds-color-base-active',
  '--ds-color-base-contrast-subtle',
  '--ds-color-base-contrast-default',
] as const;

const dataColorOptions: DataColor[] = [
  ...styrbordSemanticColors.filter((color): color is Exclude<StyrbordSemanticColor, 'focus'> => color !== 'focus'),
  ...styrbordPaletteColors,
];
const dataColorSchemeOptions: DataColorSchemes[] = ['dark', 'light'];

const baseCard: CSSProperties = {
  width: '100%',
  minHeight: '5.5rem',
  borderRadius: 'var(--ds-border-radius-md)',
  border: '1px solid var(--ds-color-border-subtle)',
  padding: 'var(--ds-size-3)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  fontFamily: 'monospace',
  fontSize: 'var(--ds-font-size-2)',
  lineHeight: 1.35,
  boxSizing: 'border-box',
};

function getTokenStyle(token: (typeof TOKENS)[number]): CSSProperties {
  const variable = `var(${token})`;

  if (token.startsWith('--ds-color-background-') || token.startsWith('--ds-color-surface-')) {
    return {
      ...baseCard,
      background: variable,
      color: 'var(--ds-color-text-default)',
      borderColor: 'var(--ds-color-border-subtle)',
    };
  }

  if (token.startsWith('--ds-color-border-')) {
    return {
      ...baseCard,
      background: 'var(--ds-color-surface-default)',
      color: 'var(--ds-color-text-default)',
      borderWidth: '3px',
      borderColor: variable,
    };
  }

  if (token.startsWith('--ds-color-text-')) {
    return {
      ...baseCard,
      background: 'var(--ds-color-surface-tinted)',
      color: variable,
      borderColor: 'var(--ds-color-border-subtle)',
    };
  }

  if (token.startsWith('--ds-color-base-contrast-')) {
    return {
      ...baseCard,
      background: 'var(--ds-color-base-default)',
      color: variable,
      borderColor: 'transparent',
    };
  }

  return {
    ...baseCard,
    background: variable,
    color: 'var(--ds-color-base-contrast-default)',
    borderColor: 'transparent',
  };
}

const ColorTokenCollections = ({ dataColor, dataColorScheme }: StoryArgs) => {
  return (
    <div
      data-color={dataColor}
      data-color-scheme={dataColorScheme}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 'var(--ds-size-3)',
        padding: 'var(--ds-size-3)',
        background: 'var(--ds-color-background-default)',
      }}
    >
      {TOKENS.map((token) => (
        <div key={token} style={getTokenStyle(token)}>
          {token}
        </div>
      ))}
    </div>
  );
};

const meta = {
  title: 'Grunnleggende/Fargesamlinger',
  tags: ['autodocs'],
  component: ColorTokenCollections,
  args: {
    dataColor: 'primary',
  },
  argTypes: {
    dataColor: {
      options: dataColorOptions,
      control: { type: 'inline-radio' },
      description: 'Applies data-color to the preview container.',
    },
    dataColorScheme: {
      options: dataColorSchemeOptions,
      control: { type: 'inline-radio' },
      description: 'Applies data-color-scheme to the preview container. Unset follows the page.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Fargetokens for hver fargesamling. `--ds-color-*`-aliasene gir fargene fra samlingen som er satt med `data-color` på et overordnet element; hvert eksempel under viser én samling.',
      },
    },
  },
  render: (args: StoryArgs) => <ColorTokenCollections {...args} />,
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { dataColor: 'primary' } };
export const Accent: Story = { args: { dataColor: 'accent' } };
export const Neutral: Story = { args: { dataColor: 'neutral' } };
export const Extra1: Story = { args: { dataColor: 'extra1' } };
export const Extra2: Story = { args: { dataColor: 'extra2' } };
export const Success: Story = { args: { dataColor: 'success' } };
export const Danger: Story = { args: { dataColor: 'danger' } };
export const Info: Story = { args: { dataColor: 'info' } };
export const Warning: Story = { args: { dataColor: 'warning' } };
export const Lyng: Story = { args: { dataColor: 'lyng' } };
export const Hav: Story = { args: { dataColor: 'hav' } };
export const Stein: Story = { args: { dataColor: 'stein' } };
export const Gress: Story = { args: { dataColor: 'gress' } };
export const Sol: Story = { args: { dataColor: 'sol' } };
export const Himmel: Story = { args: { dataColor: 'himmel' } };
export const Sand: Story = { args: { dataColor: 'sand' } };
export const Fyr: Story = { args: { dataColor: 'fyr' } };
export const Dyphav: Story = { args: { dataColor: 'dyphav' } };
export const Skog: Story = { args: { dataColor: 'skog' } };
