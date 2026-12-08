import type { Meta, StoryObj } from '@storybook/react-vite';
import Surface from '../../kystverket/Surface/Surface';
import type { BoxProps } from '../../kystverket/Box/box';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';
import { Paragraph } from '~/main';

const meta = {
  title: 'Grunnleggende/Typografi/Paragraph',
  component: Paragraph,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'ds-override'],
  parameters: {
    docs: {
      description: {
        component:
          '[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/paragraph/overview)',
      },
    },
  },
  argTypes: {
    'data-size': {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
  },
} satisfies Meta<typeof Paragraph>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Preview: Story = {
  args: {
    children:
      'Ved endringer av typografi er det viktig å merke seg at Figma rapporterer feil font-weight for medium-bold tekst.',
    'data-size': 'md',
  },
};

const defaultProps: BoxProps = {
  children: (
    <Surface gap={6}>
      <Paragraph data-size="md">
        Ved endringer av typografi er det viktig å merke seg at Figma rapporterer feil font-weight for medium-bold
        tekst. Den får font-weight: 400 i Figma men det korrekte skal være 500. Gyldige font-vekter for kystinn er 300,
        500 og 700
      </Paragraph>
      <Surface gap={4}>
        <Paragraph data-size="xl">Paragraph XLarge</Paragraph>
        <Paragraph data-size="lg">Paragraph Large</Paragraph>
        <Paragraph data-size="md">Paragraph Medium</Paragraph>
        <Paragraph data-size="sm">Paragraph Small</Paragraph>
        <Paragraph data-size="xs">Paragraph XSmall</Paragraph>
      </Surface>
      <Surface gap={4}>
        <Paragraph data-size="xl" data-weight="semibold">
          Paragraph Semibold XLarge
        </Paragraph>
        <Paragraph data-size="lg" data-weight="semibold">
          Paragraph Semibold Large
        </Paragraph>
        <Paragraph data-size="md" data-weight="semibold">
          Paragraph Semibold Medium
        </Paragraph>
        <Paragraph data-size="sm" data-weight="semibold">
          Paragraph Semibold Small
        </Paragraph>
      </Surface>
      <Surface gap={4}>
        <Paragraph data-size="xl" data-weight="medium">
          Paragraph Medium XLarge
        </Paragraph>
        <Paragraph data-size="lg" data-weight="medium">
          Paragraph Medium Large
        </Paragraph>
        <Paragraph data-size="md" data-weight="medium">
          Paragraph Medium Medium
        </Paragraph>
        <Paragraph data-size="sm" data-weight="medium">
          Paragraph Medium Small
        </Paragraph>
      </Surface>
      <Surface gap={4}>
        <Paragraph data-size="lg" data-color-variant="subtle">
          Paragraph Large subtle
        </Paragraph>
        <Paragraph data-size="md" data-color-variant="subtle">
          Paragraph Medium subtle
        </Paragraph>
        <Paragraph data-size="sm" data-color-variant="subtle">
          Paragraph Small subtle
        </Paragraph>
      </Surface>
    </Surface>
  ),
};

export const Examples: Story = {
  args: defaultProps,
};
