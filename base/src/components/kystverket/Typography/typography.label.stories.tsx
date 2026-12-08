import type { Meta, StoryObj } from '@storybook/react-vite';
import { Paragraph, Typography } from '~/main';
import Surface from '../Surface/Surface';
import type { BoxProps } from '../Box/box';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';

const meta = {
  title: 'Grunnleggende/Typografi/Label',
  component: Typography.Label,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'ds-override'],
  argTypes: {},
} satisfies Meta<typeof Typography.Label>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultProps: BoxProps = {
  children: (
    <Surface gap={4}>
      <Paragraph>
        Ved endringer av typografi er det viktig å merke seg at Figma rapporterer feil font-weight for medium-bold
        tekst. Den får font-weight: 400 i Figma men det korrekte skal være 500. Gyldige font-vekter for kystinn er 300,
        500 og 700
      </Paragraph>
      <Typography.Label size="xl" weight="semibold">
        Label XL Semibold
      </Typography.Label>
      <Typography.Label size="lg" weight="semibold">
        Label Large Semibold
      </Typography.Label>
      <Typography.Label size="md" weight="semibold">
        Label Medium Semibold
      </Typography.Label>
      <Typography.Label size="sm" weight="semibold">
        Label Small Semibold
      </Typography.Label>
      <Typography.Label size="xl" weight="medium">
        Label XL Medium
      </Typography.Label>
      <Typography.Label size="lg" weight="medium">
        Label Large Medium
      </Typography.Label>
      <Typography.Label size="md" weight="medium">
        Label Medium Medium
      </Typography.Label>
      <Typography.Label size="sm" weight="medium">
        Label Small Medium
      </Typography.Label>
      <Typography.Label size="xl">Label XL Large</Typography.Label>
      <Typography.Label size="lg">Label Large</Typography.Label>
      <Typography.Label size="md">Label Medium</Typography.Label>
      <Typography.Label size="sm">Label Small</Typography.Label>
    </Surface>
  ),
};

export const Default: Story = {
  args: defaultProps,
};
