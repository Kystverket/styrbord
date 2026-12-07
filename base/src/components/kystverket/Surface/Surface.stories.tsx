import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { styrbordPaletteColors, styrbordSemanticColors } from '@kystverket/styrbord-tokens/colors';
import { DataColor, Heading, Paragraph } from '~/main';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';
import Surface from './Surface';
import { SurfaceProps, surfaceBorderStyles, surfaceColorVariants, surfaceSizes } from './Surface.types';

const meta = {
  title: 'Komponenter/Layout/Surface',
  component: Surface,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'kyv'],
  argTypes: {
    'data-color': {
      options: [undefined, ...styrbordSemanticColors, ...styrbordPaletteColors] satisfies (DataColor | undefined)[],
      control: { type: 'select' },
    },
    'data-color-variant': {
      options: [undefined, ...surfaceColorVariants],
      control: { type: 'radio' },
    },
    'border-style': { options: surfaceBorderStyles, control: { type: 'radio' } },
    gap: { options: surfaceSizes, control: { type: 'select' } },
    p: { options: [undefined, ...surfaceSizes], control: { type: 'select' } },
    m: { options: [undefined, ...surfaceSizes], control: { type: 'select' } },
  },
} satisfies Meta<typeof Surface>;

export default meta;

type Story = StoryObj<typeof meta>;

const items = (
  <>
    <Surface data-color="primary" p={4}>
      Første
    </Surface>
    <Surface p={4} data-color="lyng" data-color-variant="subtle">
      Andre
    </Surface>
    <Surface p={4} data-color="lyng" data-color-variant="tinted">
      Tredje
    </Surface>
    <Surface p={4} data-color="lyng" data-color-variant="base">
      Fjerde
    </Surface>
  </>
);

export const Default: Story = {
  args: { children: items, gap: 2 },
};

export const Horizontal: Story = {
  args: { children: items, gap: 2, horizontal: true },
};

export const Gap: Story = {
  args: { children: items, gap: 8 },
};

export const HorizontalJustifyEnd: Story = {
  args: { children: items, gap: 4, horizontal: true, justify: 'end', align: 'center' },
};

export const HorizontalJustifyBetween: Story = {
  args: { children: items, gap: 4, horizontal: true, justify: 'between', align: 'center' },
};

const spacingExamples: Omit<SurfaceProps, 'children'>[] = [
  { p: 8, pb: 4, mt: 2 },
  { m: 8, pr: 12 },
  { p: 15, px: 4, py: 0 },
  { p: 15, pl: 0, pt: 2, pr: 4, pb: 8 },
  { m: 15, mx: 0, my: 4 },
  { m: 15, ml: 0, mt: 2, mr: 4, mb: 8 },
];

export const Spacings: Story = {
  args: {
    gap: 4,
    align: 'start',
    children: spacingExamples.map((spacing) => {
      const label = Object.entries(spacing)
        .map(([key, value]) => `${key}={${value}}`)
        .join(' ');
      return (
        <Surface key={label} data-color="gress" data-color-variant="tinted" border-style="solid">
          <Surface data-color="sol" data-color-variant="tinted" {...spacing}>
            {label}
          </Surface>
        </Surface>
      );
    }),
  },
};

export const Sizes: Story = {
  args: {
    gap: 1,
    align: 'start',
    children: surfaceSizes.map((size) => (
      <Surface key={size} horizontal align="center" gap={4}>
        <code style={{ width: '4rem' }}>{size}</code>
        <Surface data-color="primary" data-color-variant="base" p={size} radius="sm" />
      </Surface>
    )),
  },
};

export const DataSize: Story = {
  args: {
    gap: 4,
    children: (['sm', 'md', 'lg'] as const).map((dataSize) => (
      <Surface key={dataSize} data-size={dataSize} data-color="primary" p={6} gap={4} radius="lg" horizontal>
        <Surface p={4} data-color="info">
          data-size=&quot;{dataSize}&quot;
        </Surface>
        <Surface p={4} data-color="info">
          p=&#123;6&#125; gap=&#123;4&#125;
        </Surface>
      </Surface>
    )),
  },
};

export const Colors: Story = {
  args: {
    gap: 4,
    children: [...styrbordSemanticColors, ...styrbordPaletteColors].map((color) => (
      <Surface key={color} gap={2}>
        <Heading level={3} data-size="2xs">
          {color}
        </Heading>
        <Surface horizontal="screen-sm" gap={2}>
          {surfaceColorVariants.map((variant) => (
            <Surface
              key={variant}
              data-color={color}
              data-color-variant={variant}
              border-style="solid"
              p={4}
              radius="lg"
              grow
            >
              {variant}
            </Surface>
          ))}
        </Surface>
      </Surface>
    )),
  },
};

export const BorderStyles: Story = {
  args: {
    gap: 4,
    horizontal: true,
    wrap: true,
    children: surfaceBorderStyles.map((borderStyle) => (
      <Surface key={borderStyle} data-color="neutral" border-style={borderStyle} p={6} radius="lg">
        {borderStyle}
      </Surface>
    )),
  },
};

export const Radius: Story = {
  args: {
    gap: 4,
    horizontal: true,
    wrap: true,
    children: (['none', 'default', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((radius) => (
      <Surface key={radius} data-color="primary" radius={radius} p={6} border-style="solid">
        {radius}
      </Surface>
    )),
  },
};

export const WrapAndBasis: Story = {
  args: {
    gap: 8,
    children: (
      <>
        <Heading level={3} data-size="xs">
          Grow
        </Heading>
        <Surface gap={4} horizontal>
          <Surface data-color="primary" p={4} grow={3}>
            3
          </Surface>
          <Surface p={4} data-color="info" grow={2}>
            2
          </Surface>
          <Surface p={4} data-color="success" grow={1}>
            1
          </Surface>
        </Surface>
        <Heading level={3} data-size="xs">
          Wrap
        </Heading>
        <Surface gap={4} horizontal wrap>
          <Surface data-color="primary" p={4} grow basis={30}>
            1
          </Surface>
          <Surface p={4} data-color="info" grow basis={30}>
            2
          </Surface>
          <Surface p={4} data-color="success" grow basis={30}>
            3
          </Surface>
        </Surface>
        <Heading level={3} data-size="xs">
          Reverse wrap
        </Heading>
        <Surface gap={4} horizontal wrap="reverse">
          <Surface data-color="primary" p={4} grow basis={30}>
            1
          </Surface>
          <Surface p={4} data-color="info" grow basis={30}>
            2
          </Surface>
          <Surface p={4} data-color="success" grow basis={30}>
            3
          </Surface>
        </Surface>
      </>
    ),
  },
};

/** Shows the viewport width live, so it is clear which breakpoints have kicked in. */
const ViewportWidth = () => {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return <Paragraph>Vinduet er nå {width}px bredt.</Paragraph>;
};

const breakpoints = [
  ['screen-xxs', 384],
  ['screen-xs', 512],
  ['screen-sm', 640],
  ['screen-md', 768],
  ['screen-lg', 1024],
] as const;

/**
 * `horizontal` kan få et brytepunkt i stedet for `true`. Da ligger barna under hverandre på smale skjermer og legger
 * seg på rad fra brytepunktet og opp. Endre bredden med viewport-knappen i verktøylinja (Canvas), eller endre
 * størrelsen på nettleservinduet. Brytepunktene følger bredden på vinduet (her: forhåndsvisningen), ikke på containeren.
 */
export const HorizontalBreakpoints: Story = {
  parameters: {
    // In its own iframe on the docs page too: the breakpoints are media queries, and inline they would measure the
    // whole browser window instead of the preview.
    docs: { story: { inline: false, height: '58rem' } },
  },
  args: {
    gap: 8,
    children: (
      <>
        <ViewportWidth />
        {breakpoints.map(([screen, width]) => (
          <Surface key={screen} gap={2}>
            <Heading level={3} data-size="2xs">
              horizontal=&quot;{screen}&quot;, på rad fra {width}px
            </Heading>
            <Surface gap={4} horizontal={screen}>
              {[1, 2, 3].map((n) => (
                <Surface key={n} data-color="primary" border-style="solid" p={4} grow>
                  {n}
                </Surface>
              ))}
            </Surface>
          </Surface>
        ))}
      </>
    ),
  },
};

export const ShowAndHide: Story = {
  args: {
    gap: 4,
    children: (
      <>
        <Surface data-color="primary" p={4} show="screen-md">
          show=&quot;screen-md&quot; — synlig fra md og opp
        </Surface>
        <Surface p={4} data-color="info" hide="screen-md">
          hide=&quot;screen-md&quot; — skjult fra md og opp
        </Surface>
      </>
    ),
  },
};
