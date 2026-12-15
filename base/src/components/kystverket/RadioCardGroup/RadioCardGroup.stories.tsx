import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type CSSProperties } from 'react';
import cat1 from '@assets/img/cats/Cat 1.jpg';
import cat2 from '@assets/img/cats/Cat 2.jpg';
import cat3 from '@assets/img/cats/Cat 3.jpg';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';
import RadioCardGroup from './RadioCardGroup';
import type { RadioCardGroupProps, RadioCardValue } from './RadioCardGroup.types';

const Wrapper = ({ value: initialValue, ...props }: RadioCardGroupProps) => {
  const [value, setValue] = useState<RadioCardValue | undefined>(initialValue);
  return (
    <RadioCardGroup
      {...props}
      value={value}
      onChange={(v) => {
        setValue(v);
        props.onChange?.(v);
      }}
    />
  );
};

const meta = {
  title: 'Komponenter/Skjema/RadioCardGroup',
  component: Wrapper,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'kyv'],
  parameters: {
    docs: {
      description: {
        component:
          'Ett valg blant noen få alternativer, vist som store kort med ikon og tekst. Det er en ekte ' +
          'radiogruppe: `fieldset` med `legend`, og en skjult `input type="radio"` i hvert kort. Skjermlesere ' +
          'leser gruppenavnet og hvilket kort som er valgt, og piltastene flytter valget. Bruk ' +
          '`BorderedRadioGroup` når alternativene ikke har ikon eller bilde.',
      },
    },
  },
} satisfies Meta<typeof Wrapper>;

export default meta;

type Story = StoryObj<typeof meta>;

const satisfactionProps: RadioCardGroupProps = {
  label: 'Hvor fornøyd er du med tjenesten?',
  options: [
    { value: 'svaert-misfornoyd', label: 'Svært misfornøyd', icon: 'sentiment_very_dissatisfied' },
    { value: 'misfornoyd', label: 'Misfornøyd', icon: 'sentiment_dissatisfied' },
    { value: 'fornoyd', label: 'Fornøyd', icon: 'sentiment_satisfied' },
    { value: 'svaert-fornoyd', label: 'Svært fornøyd', icon: 'sentiment_very_satisfied' },
  ],
};

export const Fornoydhet: Story = {
  name: 'Fornøydhet',
  args: satisfactionProps,
};

export const MedBeskrivelse: Story = {
  name: 'Med beskrivelse',
  args: {
    label: 'Hvordan vil du motta svar?',
    description: 'Du kan endre dette senere under Min profil.',
    value: 'epost',
    options: [
      { value: 'epost', label: 'E-post', description: 'Svar innen to dager', icon: 'mail' },
      { value: 'digipost', label: 'Digital postkasse', description: 'Digipost eller e-Boks', icon: 'inbox' },
      { value: 'brev', label: 'Brev', description: 'Svar innen to uker', icon: 'description' },
    ],
  },
};

export const MedFeil: Story = {
  name: 'Med feil',
  args: {
    ...satisfactionProps,
    error: 'Velg hvor fornøyd du er med tjenesten',
  },
};

export const Valgfritt: Story = {
  args: { ...satisfactionProps, optional: true },
};

export const Deaktivert: Story = {
  args: { ...satisfactionProps, value: 'fornoyd', disabled: true },
};

export const DeaktivertAlternativ: Story = {
  name: 'Deaktivert alternativ',
  args: {
    ...satisfactionProps,
    options: satisfactionProps.options.map((option, index) => (index === 0 ? { ...option, disabled: true } : option)),
  },
};

export const Skrivebeskyttet: Story = {
  args: { ...satisfactionProps, value: 'svaert-fornoyd', readonly: true },
};

export const UtenIkon: Story = {
  name: 'Uten ikon',
  args: {
    label: 'Hvor ofte bruker du tjenesten?',
    options: [
      { value: 'daglig', label: 'Daglig' },
      { value: 'ukentlig', label: 'Ukentlig' },
      { value: 'sjeldnere', label: 'Sjeldnere' },
    ],
  },
};

export const MedBilde: Story = {
  name: 'Med bilde',
  args: {
    label: 'Hvilken katt vil du adoptere?',
    options: [
      { value: 'pus', label: 'Pus', icon: <img src={cat1} alt="" /> },
      { value: 'findus', label: 'Findus', icon: <img src={cat2} alt="" /> },
      { value: 'garfield', label: 'Garfield', icon: <img src={cat3} alt="" /> },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ '--radio-card-media-size': 'var(--ds-size-22)' } as CSSProperties}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          'Et eget `<img>` i `icon` får ikonets høyde og beholder formatet. Høyden settes med ' +
          '`--radio-card-media-size` på et element rundt gruppen. Gi bildet `alt=""`: det er pynt, og ' +
          '`label` sier hva kortet betyr.',
      },
    },
  },
};

const Swatch = ({ color }: { color: string }) => (
  <span
    data-color={color}
    style={{
      display: 'block',
      width: 'var(--ds-size-12)',
      height: 'var(--ds-size-12)',
      borderRadius: 'var(--ds-border-radius-full)',
      backgroundColor: 'var(--ds-color-base-default)',
    }}
  />
);

export const MedEgetElement: Story = {
  name: 'Med eget element',
  args: {
    label: 'Velg farge på merket',
    options: [
      { value: 'primary', label: 'Blå', icon: <Swatch color="primary" /> },
      { value: 'success', label: 'Grønn', icon: <Swatch color="success" /> },
      { value: 'warning', label: 'Oransje', icon: <Swatch color="warning" /> },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Hvilket som helst element kan stå i stedet for ikonet, og beholder sin egen størrelse. Det skjules ' +
          'for skjermlesere, så det kan ikke inneholde noe interaktivt.',
      },
    },
  },
};
