import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, Surface } from '~/main';
import Alert, { AlertProps } from './alert';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';

const meta = {
  title: 'Komponenter/Tilbakemelding/Alert',
  component: Alert,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'ds-override'],
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component: '[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/alert/overview)',
      },
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultProps: AlertProps = {
  text:
    'Bruk dette tekstfeltet til å beskrive hva varslingen handler om. Du kan bruke så mange linjer du har' +
    ' behov for, men prøv likevel å være kort og konsis.',
};

export const Default: Story = {
  args: defaultProps,
};

export const Warning: Story = {
  args: { ...defaultProps, title: 'Informativ tittel', 'data-color': 'warning' },
};

export const Success: Story = {
  args: { ...defaultProps, 'data-color': 'success' },
};

export const Danger: Story = {
  args: { ...defaultProps, 'data-color': 'danger' },
};

export const DangerAlt: Story = {
  args: { ...defaultProps, 'data-color': 'danger' },
};

export const SmallSize: Story = {
  args: { ...defaultProps, title: 'Informativ tittel', 'data-size': 'sm' },
};

export const NormalSize: Story = {
  args: { ...defaultProps, title: 'Informativ tittel', 'data-size': 'md' },
};

export const LargeSizeWithDismiss: Story = {
  args: { ...defaultProps, title: 'Informativ tittel', 'data-size': 'lg', onDismiss: () => {} },
};

export const AllSizes: Story = {
  args: defaultProps,
  render: (args) => (
    <Surface gap={4}>
      <Alert {...args} title="Informativ tittel" data-size="sm" onDismiss={() => {}} />
      <Alert {...args} title="Informativ tittel" data-size="md" onDismiss={() => {}} />
      <Alert {...args} title="Informativ tittel" data-size="lg" onDismiss={() => {}} />
    </Surface>
  ),
};

export const AnnouncedAfterAction: Story = {
  args: defaultProps,
  render: function Render() {
    const [saved, setSaved] = useState(false);
    return (
      <Surface gap={4} align="start">
        <Button variant="outline" onClick={() => setSaved(true)}>
          Lagre
        </Button>
        {/* role må stå på et element som finnes før varselet settes inn, ellers leses det ikke opp. */}
        <div role="status">{saved && <Alert data-color="success" text="Endringene er lagret." />}</div>
      </Surface>
    );
  },
};

export const DefaultKort: Story = {
  args: { ...defaultProps, text: 'Kort melding', onDismiss: () => {} },
};

export const WithErrorDismiss: Story = {
  args: {
    ...defaultProps,
    title: '',
    text: 'Feil under opplasting',
    'data-color': 'danger',
    onDismiss: () => {},
  },
};

export const WithoutBorderAndRoundedCorners: Story = {
  args: {
    ...defaultProps,
    title: '',
    text: 'Feil under opplasting',
    'data-color': 'danger',
    'border-style': 'none',
    onDismiss: () => {},
  },
};

export const Lyng: Story = {
  args: { ...defaultProps, 'data-color': 'lyng' },
};
