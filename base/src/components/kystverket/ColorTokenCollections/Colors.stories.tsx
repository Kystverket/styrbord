import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors } from '@kystverket/styrbord-tokens/colors';

type ColorScheme = 'light' | 'dark';
type Collection = keyof (typeof colors)['light'];

type StoryArgs = {
  collection: Collection;
};

/**
 * The scheme of the nearest `data-color-scheme` ancestor: the toolbar in Canvas, the light/dark switch on the
 * docs page. Watched, since both change the attribute without re-rendering the story.
 */
function useAncestorColorScheme(ref: RefObject<HTMLElement | null>): ColorScheme {
  const [scheme, setScheme] = useState<ColorScheme>('light');

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => {
      const value = ref.current?.parentElement?.closest('[data-color-scheme]')?.getAttribute('data-color-scheme');
      setScheme(value === 'dark' || (value !== 'light' && media.matches) ? 'dark' : 'light');
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-color-scheme'],
      subtree: true,
    });
    media.addEventListener('change', update);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', update);
    };
  }, [ref]);

  return scheme;
}

/** `primary` + `baseContrastDefault` → `--ds-color-primary-base-contrast-default` */
function cssVariable(collection: string, token: string): string {
  return `--ds-color-${collection}-${token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
}

const swatchStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--ds-size-1)',
  width: '9rem',
};

const labelStyle: CSSProperties = {
  fontFamily: 'monospace',
  fontSize: 'var(--ds-font-size-1)',
  lineHeight: 1.3,
  textAlign: 'center',
  color: 'var(--ds-color-neutral-text-default)',
  wordBreak: 'break-word',
};

const hexStyle: CSSProperties = {
  fontFamily: 'monospace',
  fontSize: 'var(--ds-font-size-1)',
  color: 'var(--ds-color-neutral-text-subtle)',
};

function Swatch({ variable, hex, path }: Readonly<{ variable: string; hex: string; path: string }>) {
  const squareStyle: CSSProperties = {
    width: '3rem',
    height: '3rem',
    borderRadius: 'var(--ds-border-radius-md)',
    background: hex,
    border: '1px solid var(--ds-color-neutral-border-subtle)',
  };

  return (
    <div style={swatchStyle} title={path}>
      <div style={squareStyle} />
      <span style={labelStyle}>{variable}</span>
      <span style={hexStyle}>{hex}</span>
    </div>
  );
}

const ColorTokens = ({ collection }: StoryArgs) => {
  const ref = useRef<HTMLDivElement>(null);
  const colorScheme = useAncestorColorScheme(ref);
  const tokens: Record<string, string> = colors[colorScheme][collection];

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--ds-size-4)',
        padding: 'var(--ds-size-4)',
        background: 'var(--ds-color-neutral-background-default)',
      }}
    >
      {Object.entries(tokens).map(([tokenName, hex]) => (
        <Swatch
          key={tokenName}
          variable={cssVariable(collection, tokenName)}
          hex={hex}
          path={`colors.${colorScheme}.${collection}.${tokenName}`}
        />
      ))}
    </div>
  );
};

const meta = {
  title: 'Grunnleggende/Farger',
  tags: ['autodocs'],
  component: ColorTokens,
  args: {
    collection: 'primary',
  },
  argTypes: {
    collection: {
      options: Object.keys(colors.light) as Collection[],
      control: { type: 'select' },
      description: 'Color collection to preview.',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Alle fargetokens som er tilgjengelige i kode via `import { colors } from "@kystverket/styrbord-tokens/colors"`. Hver fargeprøve viser CSS-variabelen du bruker i stilark og hex-verdien den gir; hold musepekeren over en fargeprøve for å se stien i `colors`. Følger sidens lyse eller mørke modus.',
      },
    },
  },
  render: (args: StoryArgs) => <ColorTokens {...args} />,
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { collection: 'primary' } };
export const Accent: Story = { args: { collection: 'accent' } };
export const Neutral: Story = { args: { collection: 'neutral' } };
export const Extra1: Story = { args: { collection: 'extra1' } };
export const Extra2: Story = { args: { collection: 'extra2' } };
export const Success: Story = { args: { collection: 'success' } };
export const Danger: Story = { args: { collection: 'danger' } };
export const Info: Story = { args: { collection: 'info' } };
export const Warning: Story = { args: { collection: 'warning' } };
export const Focus: Story = { args: { collection: 'focus' } };
export const Lyng: Story = { args: { collection: 'lyng' } };
export const Hav: Story = { args: { collection: 'hav' } };
export const Stein: Story = { args: { collection: 'stein' } };
export const Gress: Story = { args: { collection: 'gress' } };
export const Sol: Story = { args: { collection: 'sol' } };
export const Himmel: Story = { args: { collection: 'himmel' } };
export const Sand: Story = { args: { collection: 'sand' } };
export const Fyr: Story = { args: { collection: 'fyr' } };
export const Dyphav: Story = { args: { collection: 'dyphav' } };
export const Skog: Story = { args: { collection: 'skog' } };
