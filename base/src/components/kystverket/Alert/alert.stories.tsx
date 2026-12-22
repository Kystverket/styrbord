import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, Header, Surface } from '~/main';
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
      // Teksten fra første ## vises under eksemplene. Se DocsPage.
      examplesFirst: true,
      description: {
        component: `
Bruk \`Alert\` sparsomt: når noe brukeren ikke ventet, har skjedd, og hen trenger å vite det nå. Flere varsler på samme side er ofte et tegn på at noen av dem kan være noe annet. Mer i \`docs/varsler.md\` i pakken, og i [dokumentasjonen fra Designsystemet](https://designsystemet.no/no/components/docs/alert/overview).

## Egnet til
- En handling brukeren startet, feilet. Legg den nær det det gjelder, med en vei videre («Prøv igjen»).
- Noe lyktes, men resultatet synes ikke på siden (\`data-color="success"\`).
- Feil eller viktige hendelser i systemet.

## Uegnet til
- Noe som laster. Bruk statustekst i et \`role="status"\`-område, eventuelt med \`Spinner\`.
- Informasjon som alltid står der. Bruk vanlig tekst, eller \`Card\`.
- Feil i skjema. Bruk \`error\` på feltet, og \`ErrorSummary\` når det er flere.
- Å bekrefte noe brukeren kan se har skjedd. Resultatet er bekreftelsen.
- Valg brukeren må ta før hen kan fortsette. Bruk \`Dialog\`.
- Å fremheve innhold visuelt.
        `,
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
  parameters: { layout: 'fullscreen' },
  args: {
    ...defaultProps,
    title: 'Planlagt vedlikehold',
    text: 'Tjenesten er utilgjengelig torsdag 8. januar kl. 18–20.',
    'data-color': 'warning',
    'border-style': 'none',
    width: 'full',
  },
  render: (args) => (
    <>
      <Alert {...args} />
      <Header logo={{ product: 'Selvbetjening', url: '/' }} />
    </>
  ),
};

export const Lyng: Story = {
  args: { ...defaultProps, 'data-color': 'lyng' },
};
