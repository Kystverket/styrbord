import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Alert,
  Avatar,
  AvatarStack,
  Badge,
  Button,
  Checkbox,
  ChipCheckbox,
  ChipRemovable,
  ErrorSummary,
  Field,
  Fieldset,
  Heading,
  Icon,
  Input,
  Label,
  NumberInput,
  Paragraph,
  Radio,
  Search,
  Select,
  Switch,
  Tabs,
  Tag,
  TextArea,
  TextInput,
  ToggleGroup,
} from '~/main';
import cat1 from '@assets/img/cats/Cat 1.jpg';
import cat2 from '@assets/img/cats/Cat 2.jpg';

/**
 * SAK-1157: prototype for a new size scale. Storybook only.
 *
 * The overrides live in `storybook/storybook-style.scss` and switch on with
 * `data-size-scale="proposal"`. These stories lock the toolbar to "Dagens skala"
 * and set the attribute themselves, so current and proposal sit side by side.
 */

const tokens = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 18, 22, 26, 30] as const;
const modes = ['sm', 'md', 'lg'] as const;
type Mode = (typeof modes)[number];
type Scale = 'current' | 'proposal';

const scaleLabel: Record<Scale, string> = {
  current: 'Dagens',
  proposal: 'Forslag',
};

const scales = ['current', 'proposal'] as const;

const cellStyle: CSSProperties = {
  padding: '0.625rem 0.75rem',
  textAlign: 'right',
  fontVariantNumeric: 'tabular-nums',
  borderBottom: '1px solid var(--ds-color-neutral-border-subtle)',
};

const headerCellStyle: CSSProperties = {
  ...cellStyle,
  fontWeight: 500,
  borderBottom: '1px solid var(--ds-color-neutral-border-default)',
};

const groupStartStyle: CSSProperties = {
  borderInlineStart: '1px solid var(--ds-color-neutral-border-default)',
};

/** Measures `--ds-size-{token}` in px inside the given scale and mode. */
function useResolvedSize(token: number, mode: Mode, scale: Scale) {
  const probe = useRef<HTMLSpanElement>(null);
  const [px, setPx] = useState<string>('');

  useLayoutEffect(() => {
    if (!probe.current) return;
    const width = Number.parseFloat(getComputedStyle(probe.current).width);
    const next = `${Math.round(width * 100) / 100}`;
    if (next !== px) setPx(next);
  });

  const element = (
    <span data-size-scale={scale} style={{ display: 'contents' }}>
      <span
        ref={probe}
        data-size={mode}
        aria-hidden
        style={{ position: 'absolute', visibility: 'hidden', width: `var(--ds-size-${token})` }}
      />
    </span>
  );

  return [px, element] as const;
}

/** Proposal values that differ from today's are bold, so it needs both. */
function ResolvedSize({
  token,
  mode,
  scale,
  groupStart,
}: Readonly<{ token: number; mode: Mode; scale: Scale; groupStart: boolean }>) {
  const [currentPx, currentProbe] = useResolvedSize(token, mode, 'current');
  const [proposalPx, proposalProbe] = useResolvedSize(token, mode, 'proposal');
  const px = scale === 'current' ? currentPx : proposalPx;
  const changed = scale === 'proposal' && px !== '' && px !== currentPx;
  const onGrid = px !== '' && Number(px) % 4 === 0;

  return (
    <td
      style={{
        ...cellStyle,
        ...(groupStart && groupStartStyle),
        fontWeight: changed ? 700 : undefined,
        color: onGrid ? 'var(--ds-color-neutral-text-default)' : 'var(--ds-color-danger-text-subtle)',
      }}
    >
      {currentProbe}
      {proposalProbe}
      {px}
    </td>
  );
}

function ScaleTable() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Heading level={2} data-size="sm">
        Størrelsesskala: dagens og forslaget
      </Heading>
      <Paragraph>
        Verdiene er px. Fet skrift betyr at forslaget endrer verdien. Rødt betyr at verdien ikke er delelig med 4. I
        forslaget bruker large den felles 4 px-skalaen direkte, mens medium ligger ett trinn ned og small to trinn ned.
      </Paragraph>
      <table style={{ borderCollapse: 'collapse', width: 'max-content', position: 'relative' }}>
        <thead>
          <tr>
            <th style={{ ...headerCellStyle, textAlign: 'left' }} rowSpan={2}>
              Token
            </th>
            {scales.map((scale) => (
              <th key={scale} style={{ ...headerCellStyle, ...groupStartStyle, textAlign: 'center' }} colSpan={3}>
                {scaleLabel[scale]}
              </th>
            ))}
          </tr>
          <tr>
            {scales.map((scale) =>
              modes.map((mode, i) => (
                <th key={`${scale}-${mode}`} style={{ ...headerCellStyle, ...(i === 0 && groupStartStyle) }}>
                  {mode}
                </th>
              )),
            )}
          </tr>
        </thead>
        <tbody>
          {tokens.map((token) => (
            <tr key={token}>
              <td style={{ ...cellStyle, textAlign: 'left', fontFamily: 'monospace' }}>--ds-size-{token}</td>
              {scales.map((scale) =>
                modes.map((mode, i) => (
                  <ResolvedSize key={`${scale}-${mode}`} token={token} mode={mode} scale={scale} groupStart={i === 0} />
                )),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Column({ scale, children }: Readonly<{ scale: Scale; children: ReactNode }>) {
  return (
    <div data-size-scale={scale} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
      <Heading level={3} data-size="xs">
        {scaleLabel[scale]}
      </Heading>
      {children}
    </div>
  );
}

/**
 * Designsystemet shows tooltips in one shared popover appended to <body>, so only one can be open
 * and it never sits inside a column's data-size-scale. This renders the same `.ds-tooltip` styling
 * in place instead, pointing left at the button next to it.
 */
function StaticTooltip({ text }: Readonly<{ text: string }>) {
  return (
    <div
      className="ds-tooltip"
      popover="manual"
      data-floating="right"
      style={
        {
          display: 'block',
          position: 'relative',
          inset: 'auto',
          marginInlineStart: 'var(--dsc-tooltip-arrow-size)',
          '--_ds-floating-arrow-y': '50%',
        } as CSSProperties
      }
    >
      {text}
    </div>
  );
}

const rowStyle: CSSProperties = { display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' };

function ComponentsInMode({ mode }: Readonly<{ mode: Mode }>) {
  return (
    <div data-size={mode} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Paragraph data-size="xs" style={{ fontFamily: 'monospace' }}>
        data-size=&quot;{mode}&quot;
      </Paragraph>

      <div style={rowStyle}>
        <Button size={mode} variant="filled">
          <Icon material="file_save" />
          Lagre
        </Button>
        <Button size={mode} variant="outline">
          <Icon material="add" />
          Legg til
        </Button>
        <Button size={mode} variant="outline">
          Avbryt
        </Button>
      </div>

      <div style={rowStyle}>
        <ChipCheckbox defaultChecked>Valgt</ChipCheckbox>
        <ChipCheckbox>Ikke valgt</ChipCheckbox>
        <ChipRemovable>Fjernbar</ChipRemovable>
        <Tag data-size={mode}>Tag</Tag>
      </div>

      <div style={rowStyle}>
        <Switch label="Varsler" defaultChecked />
        <Checkbox label="Godta vilkår" defaultChecked />
      </div>

      <div style={rowStyle}>
        <Badge count={5} />
        <Badge count={120} maxCount={99} data-color="danger" />
        {/* Default size is a fixed 42 px; var(--ds-size-12) lets the stack follow the scale. */}
        <AvatarStack size="var(--ds-size-12)" aria-label="Deltakere">
          <li>
            <Avatar data-size={mode} aria-label="Magnus Ekset" initials="ME" />
          </li>
          <li>
            <Avatar data-size={mode} aria-label="Ola Nordmann">
              <img src={cat1} alt="" />
            </Avatar>
          </li>
          <li>
            <Avatar data-size={mode} aria-label="Kari Nordmann">
              <img src={cat2} alt="" />
            </Avatar>
          </li>
        </AvatarStack>
      </div>

      <div style={rowStyle}>
        <Button size={mode} variant="ghost" data-tooltip="Dette er en tooltip">
          Tooltip
        </Button>
        <StaticTooltip text="Dette er en tooltip" />
      </div>

      <TextInput label="Navn" value="Ola Nordmann" readOnly />

      {/* Neutral secondary: the proposed Styrbord default (draft PR), set here by hand. */}
      <ToggleGroup defaultValue="innboks" aria-label="Mappe" data-color="neutral" variant="secondary">
        <ToggleGroup.Item value="innboks">Innboks</ToggleGroup.Item>
        <ToggleGroup.Item value="utkast">Utkast</ToggleGroup.Item>
        <ToggleGroup.Item value="arkiv">Arkiv</ToggleGroup.Item>
      </ToggleGroup>

      <Tabs defaultValue="båter">
        <Tabs.List>
          <Tabs.Tab value="båter">
            <Icon material="directions_boat" aria-hidden />
            Båter
          </Tabs.Tab>
          <Tabs.Tab value="seilbåter">
            <Icon material="sailing" aria-hidden />
            Seilbåter
          </Tabs.Tab>
          <Tabs.Tab value="fyr">Fyr</Tabs.Tab>
        </Tabs.List>
      </Tabs>
    </div>
  );
}

const kommuner = [
  { value: 'bergen', label: 'Bergen' },
  { value: 'oslo', label: 'Oslo' },
  { value: 'tromso', label: 'Tromsø' },
];

function FormFieldsInMode({ mode }: Readonly<{ mode: Mode }>) {
  const radioName = useId();
  const [name, setName] = useState('Ola Nordmann');
  const [email, setEmail] = useState('ola@');
  const [length, setLength] = useState<number | undefined>(12);
  const [kommune, setKommune] = useState('bergen');
  const [description, setDescription] = useState('Båten ligger ved kai.');

  return (
    <div data-size={mode} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Paragraph data-size="xs" style={{ fontFamily: 'monospace' }}>
        data-size=&quot;{mode}&quot;
      </Paragraph>

      <TextInput label="Navn" description="Slik det står i passet" value={name} onChange={setName} />
      <TextInput label="E-post" value={email} onChange={setEmail} error="Skriv en gyldig e-postadresse" />
      <NumberInput label="Lengde" suffix="meter" value={length} onChange={setLength} />

      {/* TextInput's prefix and suffix take text only, so icons need Field.Affixes directly. */}
      <Field>
        <Label>E-post med ikon før</Label>
        <Field.Affixes>
          <Field.Affix>
            <Icon material="mail" />
          </Field.Affix>
          <Input defaultValue="ola@nordmann.no" />
        </Field.Affixes>
      </Field>
      <Field>
        <Label>Dato med ikon etter</Label>
        <Field.Affixes>
          <Input defaultValue="22.12.2026" />
          <Field.Affix>
            <Icon material="calendar_month" />
          </Field.Affix>
        </Field.Affixes>
      </Field>
      <Select label="Kommune" options={kommuner} value={kommune} onChange={setKommune} />
      <TextArea label="Beskrivelse" value={description} onChange={setDescription} />

      <Fieldset>
        <Fieldset.Legend>Type fartøy</Fieldset.Legend>
        <Radio name={radioName} label="Fritidsbåt" value="fritid" defaultChecked />
        <Radio name={radioName} label="Næringsfartøy" value="naering" />
      </Fieldset>

      <Fieldset>
        <Fieldset.Legend>Utstyr om bord</Fieldset.Legend>
        <Checkbox label="Redningsvest" defaultChecked />
        <Checkbox label="Brannslukker" />
      </Fieldset>

      <Search>
        <Search.Input aria-label="Søk" defaultValue="Bergen" />
        <Search.Clear />
      </Search>
    </div>
  );
}

function FeedbackInMode({ mode }: Readonly<{ mode: Mode }>) {
  return (
    <div data-size={mode} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Paragraph data-size="xs" style={{ fontFamily: 'monospace' }}>
        data-size=&quot;{mode}&quot;
      </Paragraph>

      {/* Alert's data-size only reaches its text, so it is set here as well as on the wrapper. */}
      <Alert data-size={mode} data-color="info" title="Søknaden er lagret" text="Du kan fortsette der du slapp." />
      <Alert data-size={mode} data-color="success" text="Endringene er lagret." />
      <Alert
        data-size={mode}
        data-color="warning"
        title="Fristen nærmer seg"
        text="Søknaden må sendes innen 1. februar."
        onDismiss={() => {}}
      />
      <Alert data-size={mode} data-color="danger" text="Noe gikk galt. Prøv igjen senere." />

      <ErrorSummary>
        <ErrorSummary.Heading>For å sende søknaden må du rette opp dette:</ErrorSummary.Heading>
        <ErrorSummary.List>
          <ErrorSummary.Item>
            <ErrorSummary.Link href="#">Skriv inn fullt navn</ErrorSummary.Link>
          </ErrorSummary.Item>
          <ErrorSummary.Item>
            <ErrorSummary.Link href="#">Velg kommune</ErrorSummary.Link>
          </ErrorSummary.Item>
        </ErrorSummary.List>
      </ErrorSummary>
    </div>
  );
}

function SideBySide({ Content }: Readonly<{ Content: (props: { mode: Mode }) => ReactNode }>) {
  return (
    <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
      {(['current', 'proposal'] as const).map((scale) => (
        <Column key={scale} scale={scale}>
          {modes.map((mode) => (
            <Content key={mode} mode={mode} />
          ))}
        </Column>
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Grunnleggende/Størrelsesskala',
  tags: ['!autodocs', 'experimental'],
  // The toolbar sets data-size-scale on <html>, which would leak into the "Dagens" column.
  globals: { sizeScale: 'current' },
  parameters: {
    docs: {
      description: {
        component:
          'Prototype for SAK-1157. Bruk «Størrelsesskala» i verktøylinja for å se forslaget i alle andre stories.',
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Skala: Story = {
  render: () => <ScaleTable />,
};

export const KomponenterSideOmSide: Story = {
  name: 'Komponenter side om side',
  render: () => <SideBySide Content={ComponentsInMode} />,
};

export const SkjemafeltSideOmSide: Story = {
  name: 'Skjemafelt side om side',
  render: () => <SideBySide Content={FormFieldsInMode} />,
};

export const TilbakemeldingSideOmSide: Story = {
  name: 'Tilbakemelding side om side',
  render: () => <SideBySide Content={FeedbackInMode} />,
};
