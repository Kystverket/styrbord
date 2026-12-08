import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Soknadsskjema } from './Soknadsskjema';
import readme from './README.md?raw';

const meta = {
  title: 'Patterns/Forms/Søknadsskjema',
  component: Soknadsskjema,
  tags: ['autodocs'],
  // visFeil finnes bare for demoen, så den hører ikke hjemme i Props-tabellen.
  argTypes: { visFeil: { table: { disable: true } } },
  parameters: {
    layout: 'padded',
    docs: {
      // README.md er både dokumentasjonen her og veiledningen som følger med npm-pakken.
      description: { component: readme.replace(/^# .*\n/, '') },
      // Eksemplene først, så resten av README. Se DocsPage.
      examplesFirst: true,
    },
  },
} satisfies Meta<typeof Soknadsskjema>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Slik ser skjemaet ut etter en tom innsending: feiloppsummeringen under overskriften lenker til hvert
 * felt, og feltene viser feilen sin. Når brukeren sender inn, tar oppsummeringen også fokus.
 */
export const TomInnsending: Story = {
  args: { visFeil: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Send søknad' }));
    const summary = await canvas.findByText('For å sende søknaden må du rette opp dette:');
    const summaryRoot = summary.closest('[tabindex]');
    // Oppsummeringen står der fra start, og fokus flyttes én frame etter innsendingen.
    await waitFor(() => expect(summaryRoot).toHaveFocus());
    await expect(canvas.getByRole('link', { name: 'Skriv inn navnet ditt' })).toHaveAttribute('href', '#soknad-navn');
    await userEvent.click(canvas.getByRole('link', { name: 'Skriv inn navnet ditt' }));
    await expect(canvas.getByLabelText('Fullt navn')).toHaveFocus();
  },
};
