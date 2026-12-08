import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Stegskjema } from './Stegskjema';
import readme from './README.md?raw';

const meta = {
  title: 'Patterns/Forms/Stegskjema',
  component: Stegskjema,
  tags: ['autodocs'],
  // visFeil og visGjennomgang finnes bare for demoen, så de hører ikke hjemme i Props-tabellen.
  argTypes: { visFeil: { table: { disable: true } }, visGjennomgang: { table: { disable: true } } },
  parameters: {
    layout: 'padded',
    docs: {
      // README.md er både dokumentasjonen her og veiledningen som følger med npm-pakken.
      description: { component: readme.replace(/^# .*\n/, '') },
      // Eksemplene først, så resten av README. Se DocsPage.
      examplesFirst: true,
    },
  },
} satisfies Meta<typeof Stegskjema>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Slik ser første steg ut etter «Neste steg» med tomme felt: steget stopper, og feiloppsummeringen under
 * overskriften lenker til feltene. Det valgfrie organisasjonsnummeret gir ingen feil.
 */
export const StoppPaForsteSteg: Story = {
  name: 'Stopp på første steg',
  args: { visFeil: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Neste steg' }));
    const summary = await canvas.findByText('For å gå videre må du rette opp dette:');
    // Oppsummeringen står der fra start, og fokus flyttes én frame etter innsendingen.
    await waitFor(() => expect(summary.closest('[tabindex]')).toHaveFocus());
    await expect(canvas.getByRole('link', { name: 'Skriv inn navnet ditt' })).toHaveAttribute('href', '#steg-navn');
    // Valgfritt felt som står tomt, er ingen feil.
    await expect(canvas.queryByRole('link', { name: /Organisasjonsnummeret/ })).not.toBeInTheDocument();
    await expect(canvas.queryByRole('button', { name: 'Forrige steg' })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('link', { name: 'Skriv inn e-postadressen din' }));
    await expect(canvas.getByLabelText(/E-post/)).toHaveFocus();
  },
};

/**
 * Siste steg: svarene samlet i `Summary`, én del per steg med «Endre svar», og «Ikke oppgitt» for et
 * valgfritt felt som står tomt. «Forrige steg» til venstre og «Send inn» til høyre.
 */
export const SeGjennom: Story = {
  name: 'Se gjennom og send inn',
  args: { visGjennomgang: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Ikke oppgitt')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Endre svar om tiltak' }));
    await expect(await canvas.findByRole('heading', { name: 'Om tiltaket' })).toHaveFocus();
    await expect(canvas.getByRole('radio', { name: 'LS 1 (opptil 200 meter)' })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', { name: 'Neste steg' }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Send inn' }));
    await expect(await canvas.findByText('Søknaden er sendt')).toBeInTheDocument();
  },
};

/**
 * Hele flyten: fyll ut, se gjennom, endre et svar og send inn. Her vises bare starten. Trykk «Åpne i canvas»
 * for å se flyten spilles av, eller kjør testen i Interactions-panelet der.
 */
export const HeleVeien: Story = {
  name: 'Hele veien',
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('Søker', async () => {
      await userEvent.type(canvas.getByLabelText(/Fullt navn/), 'Kari Nordmann');
      await userEvent.type(canvas.getByLabelText(/E-post/), 'kari@example.no');
      await userEvent.type(canvas.getByLabelText(/Telefonnummer/), '+47 912 34 567');
      await userEvent.click(canvas.getByRole('button', { name: 'Neste steg' }));
      await expect(await canvas.findByRole('heading', { name: 'Om tiltaket' })).toHaveFocus();
    });

    await step('Tiltak, med oppfølgingsspørsmål', async () => {
      await expect(canvas.queryByText('Størrelse på farvannsskiltet')).not.toBeInTheDocument();
      await userEvent.click(canvas.getByRole('radio', { name: 'Farvannsskilt' }));
      await userEvent.click(await canvas.findByRole('radio', { name: 'LS 1 (opptil 200 meter)' }));
      await userEvent.click(canvas.getByRole('radio', { name: 'Ny' }));
      await userEvent.type(
        canvas.getByLabelText(/Beskriv tiltakets virkning/),
        'Skiltet markerer en ny bro over sundet.',
      );
      await userEvent.click(canvas.getByRole('button', { name: 'Neste steg' }));
    });

    await step('Se gjennom og endre et svar', async () => {
      await expect(await canvas.findByRole('heading', { name: 'Se gjennom og send inn' })).toHaveFocus();
      await expect(canvas.getByText('Ikke oppgitt')).toBeInTheDocument();
      await userEvent.click(canvas.getByRole('button', { name: 'Endre svar om søker' }));
      await expect(await canvas.findByRole('heading', { name: 'Om søkeren' })).toHaveFocus();
      await expect(canvas.getByLabelText(/Fullt navn/)).toHaveValue('Kari Nordmann');
      await userEvent.click(canvas.getByRole('button', { name: 'Neste steg' }));
      await userEvent.click(await canvas.findByRole('button', { name: 'Neste steg' }));
    });

    await step('Send inn', async () => {
      await userEvent.click(await canvas.findByRole('button', { name: 'Send inn' }));
      await expect(await canvas.findByText('Søknaden er sendt')).toBeInTheDocument();
    });
  },
};
