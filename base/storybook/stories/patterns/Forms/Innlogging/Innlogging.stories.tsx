import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Innlogging } from './Innlogging';
import readme from './README.md?raw';

const meta = {
  title: 'Patterns/Forms/Innlogging',
  component: Innlogging,
  tags: ['autodocs'],
  // visFeil finnes bare for demoen, så den hører ikke hjemme i Props-tabellen.
  argTypes: { visFeil: { table: { disable: true } } },
  parameters: {
    layout: 'fullscreen',
    docs: {
      // README.md er både dokumentasjonen her og veiledningen som følger med npm-pakken.
      description: { component: readme.replace(/^# .*\n/, '') },
      // Eksemplene først, så resten av README. Se DocsPage.
      examplesFirst: true,
    },
  },
  // I canvas fyller den beige siden hele høyden, som en ekte innloggingsside. På dokumentasjonssiden
  // følger hvert eksempel innholdet sitt. Kortet har `grow`, så det fyller flex-forelderen.
  decorators: [
    (Story, { viewMode }) =>
      viewMode === 'story' ? (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Story />
        </div>
      ) : (
        <Story />
      ),
  ],
} satisfies Meta<typeof Innlogging>;

export default meta;

type Story = StoryObj<typeof meta>;

/** E-post først, så en engangskode på e-post. Slik er innloggingen i selvbetjeningen. */
export const Engangskode: Story = {
  args: { metode: 'engangskode' },
};

/** E-post og passord på én gang, med hjelpelenker under. */
export const Passord: Story = {
  args: { metode: 'passord' },
};

/** Tom e-post: én feil, så fokus går rett til feltet og ingen oppsummering vises. */
export const EngangskodeTomEpost: Story = {
  name: 'Engangskode: tom e-post',
  args: { metode: 'engangskode', visFeil: 'tom' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Skriv inn e-postadressen din')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Send engangskode' }));
    await expect(canvas.getByLabelText('E-postadresse')).toHaveFocus();
  },
};

/** Koden stemmer ikke: feilen står på kodefeltet, og det brukeren skrev, blir stående. */
export const EngangskodeFeilKode: Story = {
  name: 'Engangskode: feil kode',
  args: { metode: 'engangskode', godkjenn: () => false, visFeil: 'avvist' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const kode = canvas.getByLabelText('Engangskode');
    await expect(kode).toHaveValue('123456');
    await expect(canvas.getByText(/Koden stemmer ikke/)).toBeInTheDocument();
    // Feilen forsvinner når brukeren retter, og kommer tilbake hvis koden fortsatt er feil.
    await userEvent.type(kode, '7');
    await expect(canvas.queryByText(/Koden stemmer ikke/)).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Logg inn' }));
    await expect(await canvas.findByText(/Koden stemmer ikke/)).toBeInTheDocument();
    await expect(kode).toHaveFocus();
  },
};

/** Begge feltene tomme: to feil, så feiloppsummeringen vises og tar fokus. */
export const PassordTomt: Story = {
  name: 'Passord: tomt skjema',
  args: { metode: 'passord', visFeil: 'tom' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Logg inn' }));
    const summary = await canvas.findByText('For å logge inn må du rette opp dette:');
    // Oppsummeringen står der fra start, og fokus flyttes én frame etter innsendingen.
    await waitFor(() => expect(summary.closest('[tabindex]')).toHaveFocus());
    await userEvent.click(canvas.getByRole('link', { name: 'Skriv inn passordet ditt' }));
    await expect(canvas.getByLabelText('Passord')).toHaveFocus();
  },
};

/** Serveren avviser e-post og passord: et varsel som ikke sier hvilket av dem som er feil. */
export const PassordAvvist: Story = {
  name: 'Passord: avvist',
  args: { metode: 'passord', godkjenn: () => false, visFeil: 'avvist' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const varsel = 'Vi fant ingen bruker med den e-postadressen og det passordet';
    await expect(canvas.getByText(varsel)).toBeInTheDocument();
    // Varselet forsvinner når brukeren endrer noe, og kommer tilbake ved neste avvisning.
    await userEvent.type(canvas.getByLabelText('Passord'), '2');
    await expect(canvas.queryByText(varsel)).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Logg inn' }));
    await expect(await canvas.findByText(varsel)).toBeInTheDocument();
  },
};
