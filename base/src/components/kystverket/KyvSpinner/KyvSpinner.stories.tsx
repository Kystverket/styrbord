import type { Meta, StoryObj } from '@storybook/react-vite';
import KyvSpinner, { type KyvSpinnerSeason } from './KyvSpinner';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';

const SEASONS: KyvSpinnerSeason[] = ['lucia', 'christmas', 'easter', 'constitution-day', 'midsummer', 'halloween'];

const meta = {
  title: 'Komponenter/Tilbakemelding/KyvSpinner',
  component: KyvSpinner,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'kyv'],
  parameters: {
    docs: {
      description: {
        component: `
Indeterminate laste-animasjon: et fyrtårn på en grønn øy, med roterende lysstråle og bølger som ruller forbi.

Standard er en strektegning på gjennomsiktig bakgrunn, i samme stil som fyr-ikonet. Med \`variant="scene"\` får du en fargelagt scene med himmel, hav og øy.

Begge følger fargemodus — sol i lys modus, måne og stjerner i mørk modus (\`data-color-scheme\`, også \`auto\`).

Brukes når en operasjon tar ubestemt tid og brukeren trenger visuell tilbakemelding om at noe skjer.

**Egnet til:**
- Sidelasting
- API-kall uten kjent varighet
- Bakgrunnsoperasjoner

**Høytider:**
Med \`season\` får fyret en egen høytidsutgave: \`lucia\`, \`christmas\`, \`easter\`, \`constitution-day\` (17. mai), \`midsummer\` (sankthans) og \`halloween\`. Standard er \`season="auto"\`, som velger ut fra dagens dato og viser ingen pynt resten av året. \`season="none"\` slår pynten av.

**Tilgjengelighet:**
Komponenten har \`role="status"\` og \`aria-label\` (standard: "Laster"). Animasjonen stoppes automatisk ved \`prefers-reduced-motion: reduce\`; da står strålen stille.
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: 'radio',
      options: ['outline', 'scene'],
    },
    season: {
      control: 'select',
      options: ['auto', 'none', ...SEASONS],
    },
  },
} satisfies Meta<typeof KyvSpinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { size: 'md' },
};

export const Small: Story = {
  args: { size: 'sm' },
};

export const Large: Story = {
  args: { size: 'lg' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2rem' }}>
      <KyvSpinner size="sm" />
      <KyvSpinner size="md" />
      <KyvSpinner size="lg" />
    </div>
  ),
};

export const DayAndNight: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <div
        data-color-scheme="light"
        style={{ background: 'var(--ds-color-neutral-background-default)', padding: '1rem' }}
      >
        <KyvSpinner size="md" />
      </div>
      <div
        data-color-scheme="dark"
        style={{ background: 'var(--ds-color-neutral-background-default)', padding: '1rem' }}
      >
        <KyvSpinner size="md" />
      </div>
    </div>
  ),
};

export const Scene: Story = {
  args: { size: 'md', variant: 'scene' },
};

export const SceneDayAndNight: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <div data-color-scheme="light">
        <KyvSpinner size="md" variant="scene" />
      </div>
      <div data-color-scheme="dark">
        <KyvSpinner size="md" variant="scene" />
      </div>
    </div>
  ),
};

export const WithoutSeason: Story = {
  args: { size: 'md', variant: 'scene', season: 'none' },
};

export const Season: Story = {
  args: { size: 'md', variant: 'scene', season: 'christmas' },
};

const SeasonGrid = ({ variant }: { variant: 'outline' | 'scene' }) => (
  <div style={{ display: 'grid', gap: '1.5rem' }}>
    {(['light', 'dark'] as const).map((scheme) => (
      <div
        key={scheme}
        data-color-scheme={scheme}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
          padding: '1rem',
          background: 'var(--ds-color-neutral-background-default)',
          color: 'var(--ds-color-neutral-text-default)',
        }}
      >
        {SEASONS.map((season) => (
          <figure key={season} style={{ margin: 0, textAlign: 'center' }}>
            <KyvSpinner size="md" variant={variant} season={season} />
            <figcaption>{season}</figcaption>
          </figure>
        ))}
      </div>
    ))}
  </div>
);

export const AllSeasons: Story = {
  render: () => <SeasonGrid variant="scene" />,
};

export const AllSeasonsOutline: Story = {
  render: () => <SeasonGrid variant="outline" />,
};
