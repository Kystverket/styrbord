import type { Meta, StoryObj } from '@storybook/react-vite';
import Stepper, { StepItem, StepItemColor, StepperProps } from './stepper';
import { Surface } from '~/main';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';

const meta = {
  title: 'Komponenter/Navigasjon/Stepper',
  component: Stepper,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'kyv'],
  argTypes: {},
} satisfies Meta<typeof Stepper>;

export default meta;

type Story = StoryObj<typeof meta>;

const steps: StepItem[] = [
  {
    label: 'Lage vaffelrøre',
  },
  {
    label: 'Steke vafler',
  },
  {
    label: 'Vente på vafler',
  },
  {
    label: 'Ha syltetøy på vafler',
  },
  {
    label: 'Selge vafler',
  },
  {
    label: 'Ta imot betaling',
  },
  {
    label: 'Profitt',
  },
];

const defaultProps: StepperProps = {
  step: 3,
  steps: [...steps],
};

export const Default: Story = {
  args: defaultProps,
};

export const AutoVertical: Story = {
  args: defaultProps,
  decorators: [
    (Story) => (
      <Surface width="form-sidebar" p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const Vertical: Story = {
  args: { ...defaultProps, orientation: 'vertical' },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const HorizontalForced: Story = {
  args: { ...defaultProps, orientation: 'horizontal', forceOrientation: true },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const HorizontalForcedSmall: Story = {
  args: { ...defaultProps, orientation: 'horizontal', forceOrientation: true },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <div data-size="sm">
          <Story />
        </div>
      </Surface>
    ),
  ],
};

export const HideLabels: Story = {
  args: { ...defaultProps, labels: 'never' },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const OnlyCurrentLabel: Story = {
  args: { ...defaultProps, labels: 'current' },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const Clickable: Story = {
  args: { step: 5, steps: steps.map((step) => ({ ...step, onClick: () => {} })) },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const Smaller: Story = {
  args: { 'data-size': 'sm', step: 5, steps: steps.map((step) => ({ ...step, onClick: () => {} })) },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const Larger: Story = {
  args: { 'data-size': 'lg', step: 5, steps: steps.map((step) => ({ ...step, onClick: () => {} })) },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

const colors: StepItemColor[] = ['accent', 'success', 'warning', 'danger', 'neutral'];

export const Colors: Story = {
  args: {
    step: 5,
    steps: steps.map((step, index) => ({
      ...step,
      onClick: () => {},
      variant: 'filled',
      'data-color': colors[index % colors.length],
    })),
  },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

export const Icons: Story = {
  args: {
    step: 5,
    steps: steps.map((step, index) => ({
      ...step,
      onClick: () => {},
      icon: index % 3 === 0 ? 'anchor' : index % 3 === 1 ? 'archive' : 'chat',
    })),
  },
  decorators: [
    (Story) => (
      <Surface p={4}>
        <Story />
      </Surface>
    ),
  ],
};

const longSteps: StepItem[] = [
  { label: 'Opprett sak' },
  { label: 'Fyll ut opplysninger' },
  { label: 'Last opp vedlegg' },
  { label: 'Ferdigstill brev' },
  { label: 'Send til godkjenning' },
];

export const LongLabelsNarrow: Story = {
  name: 'Lange navn i smal ramme',
  args: { step: 3, steps: longSteps, orientation: 'horizontal', forceOrientation: true },
  parameters: {
    docs: {
      description: {
        story:
          'Navnene brytes over flere linjer i stedet for å kuttes, og strekene står midt på sirklene. ' +
          'Smalere enn 40rem vises bare navnet på det aktive steget. De andre leses fortsatt av skjermleser.',
      },
    },
  },
  render: (args) => (
    <Surface gap={6} p={4}>
      {['24rem', '44rem', '60rem'].map((width) => (
        <Surface key={width} gap={2} style={{ width, maxWidth: '100%' }}>
          <span>{width}</span>
          <Surface border-style="solid" radius="default" p={3}>
            <Stepper {...args} />
          </Surface>
        </Surface>
      ))}
    </Surface>
  ),
};
