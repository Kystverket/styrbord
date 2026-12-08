import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Innlogging } from './Innlogging';
import readme from './README.md?raw';

const meta = {
  title: 'Patterns/Forms/Innlogging',
  component: Innlogging,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      // README.md er både dokumentasjonen her og veiledningen som følger med npm-pakken.
      description: { component: readme.replace(/^# .*\n/, '') },
      // Eksemplene først, så resten av README. Se DocsPage.
      examplesFirst: true,
    },
  },
} satisfies Meta<typeof Innlogging>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Begge feltene tomme: to feil, så feiloppsummeringen vises og tar fokus. */
export const TomInnlogging: Story = {
  name: 'Tom innlogging',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Logg inn' }));
    const summary = await canvas.findByText('For å logge inn må du rette opp dette:');
    await expect(summary.closest('[tabindex]')).toHaveFocus();
    await expect(canvas.getByRole('link', { name: 'Skriv inn passordet ditt' })).toHaveAttribute(
      'href',
      '#innlogging-passord',
    );
    await userEvent.click(canvas.getByRole('link', { name: 'Skriv inn passordet ditt' }));
    await expect(canvas.getByLabelText('Passord')).toHaveFocus();
  },
};

/** Bare passordet mangler: én feil trenger ingen oppsummering, fokus går rett til feltet. */
export const ManglerPassord: Story = {
  name: 'Mangler passord',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('E-post'), 'kari@example.no');
    await userEvent.click(canvas.getByRole('button', { name: 'Logg inn' }));
    await expect(canvas.getByLabelText('Passord')).toHaveFocus();
    await expect(canvas.getByText('Skriv inn passordet ditt')).toBeInTheDocument();
    await expect(canvas.queryByText('For å logge inn må du rette opp dette:')).not.toBeInTheDocument();
  },
};

/** Serveren avviser e-post og passord: et varsel som ikke sier hvilket av dem som er feil. */
export const FeilPassord: Story = {
  name: 'Feil passord',
  args: { godkjenn: () => false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('E-post'), 'kari@example.no');
    await userEvent.type(canvas.getByLabelText('Passord'), 'feil-passord');
    await userEvent.click(canvas.getByRole('button', { name: 'Logg inn' }));
    await expect(
      await canvas.findByText('Vi fant ingen bruker med den e-postadressen og det passordet'),
    ).toBeInTheDocument();
  },
};
