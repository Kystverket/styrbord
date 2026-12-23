# Velge komponenter

## Styrbord eller Designsystemet?

Alt importeres fra `@kystverket/styrbord`. Pakken eksporterer tre slags komponenter:

- **Styrbords egne** (`Surface`, `PageHeading`, `Header`, `Footer`, `Datepicker`, `FileUploader`,
  `BorderedRadioGroup`, `Stepper`, `Summary` …). Finnes bare her.
- **Designsystemet-komponenter med Styrbord-tilpasning** (`Button`, `TextInput`, `TextArea`, `Select`,
  `NumberInput`, `Tabs`, `Tag`, `ToggleGroup`, `Chip` …). API-et kan avvike fra Designsystemets. Les typene, ikke Designsystemets
  eksempler.
- **Uendrede Designsystemet-komponenter** (`Heading`, `Paragraph`, `Checkbox`, `ErrorSummary`, `Dialog` …).
  Designsystemets dokumentasjon gjelder.

Der begge finnes, bruk Styrbords: `TextInput` framfor `Textfield`, `TextArea` framfor `Textarea`.
Styrbords felt tar `value` og `onChange(value)` med selve verdien, ikke en event, og merker påkrevde og
valgfrie felt likt overalt.

## Button

`variant` er `filled | outline | ghost | subtle | dashed`. Designsystemets `primary | secondary | tertiary`
virker ikke:

| Designsystemet | Styrbord  |
| -------------- | --------- |
| `primary`      | `filled`  |
| `secondary`    | `outline` |
| `tertiary`     | `ghost`   |

Bruk én `filled`-knapp for hovedhandlingen i en visning, og `outline` eller `ghost` for resten. Plassering,
rekkefølge og tekst: se [knapper.md](knapper.md).

## Tabs

Bruk `Tabs`, `Tabs.List`, `Tabs.Tab` og `Tabs.Panel` fra Styrbord. Valgt tab skilles fra de andre med
tykkere tekst (500 mot 300) og strek under. Alle tabs har tekst i primærfarge. Ikonene er lysere når taben ikke er valgt. Styrbord holder av bredden for den tykke teksten,
så tabene står stille når en annen velges. Det virker når teksten er en streng rett i `Tabs.Tab`:

```tsx
<Tabs.Tab value="saker">
  <Icon material="description" />
  Saker
</Tabs.Tab>
```

Tekst pakket inn i et eget element (`<span>Saker</span>`) virker også, men da kan tabene flytte seg en
piksel eller to. Det samme gjelder `TabsTab`, som er Designsystemets uendrede komponent.

Ikoner i en tab er ett hakk mindre enn vanlige ikoner (16/18/20px for `sm`/`md`/`lg`).

## ToggleGroup

Standard er `data-color="neutral"` og `variant="secondary"`, ikke Designsystemets `primary`. En ToggleGroup
står ofte sammen med andre komponenter, for eksempel over en liste eller et kart, og skal ikke konkurrere
med hovedhandlingen. Sett `variant="primary"` eller en annen `data-color` bare når valget er det viktigste i
visningen.

## Alert

Bruk `Alert` sparsomt: når noe brukeren ikke ventet, har skjedd, og hen trenger å vite det nå. Mens noe laster,
for informasjon som alltid står der, og for feil i skjema finnes det bedre løsninger. Se
[varsler.md](varsler.md#vurder-heller).

## Layout: Surface

`Surface` er en flex-boks med avstand, farge, kantlinje og bredde som props. Ingenting er satt før du ber om
det.

```tsx
<Surface horizontal gap={4} p={6} data-color="neutral" data-color-variant="subtle" radius="md">
  …
</Surface>
```

- **Avstand** (`gap`, `p`, `px`, `m`, `mt` …) er steg på størrelsesskalaen: `gap={4}` er
  `var(--ds-size-4)`. Skalaen følger `data-size`.
- **`horizontal`** legger barna på rad. Med en skjermstørrelse (`horizontal="md"`) blir det rad fra den
  bredden og opp, så det stables på mobil.
- **`width="form"`** gir en lesbar maksbredde for skjemaer og tekst.
- `Box` er utgått. Bytt den ut med `Surface` når du er innom koden: del spacing på 4 (`gap={16}` →
  `gap={4}`), og `color="x"` blir `data-color="x" data-color-variant="subtle"`.

## ClickableCard

Et kort der hele flaten er klikkbar, for eksempel for å åpne et `SideSheet` eller gå til en side. Med
`href` blir det en lenke, ellers en knapp.

```tsx
<ClickableCard heading="Forespørsel om nautisk vurdering" icon="picture_as_pdf" headingLevel={3} onClick={open} />
```

- **Navnet er overskriften.** Skjermlesere leser bare `heading` som navnet på lenken eller knappen, og
  `description` som beskrivelse. Hold overskriften kort og unik på siden. Sett `headingLevel` så den passer
  inn i overskriftsstrukturen.
- **Unngå `aria-label`.** Den erstatter overskriften som navn. Trenger du den, start med overskriftsteksten
  (`aria-label="Søknad 42, åpne detaljer"` for overskriften «Søknad 42»). Ellers hører skjermleserbrukere
  noe annet enn det som står på kortet, og talestyring med det synlige ordet virker ikke (WCAG 2.5.3).
- **`data-size`** er `sm` eller `md` (standard). Bruk `sm` i tette lister og skjemaer.
- **Innhold i `children`** kan ha egne lenker og knapper. De ligger over kortet og virker hver for seg.
  Resten av kortet åpner kortets egen handling.

## Chip

Chip er for filtre: `Chip.Checkbox` og `Chip.Radio` for valg, `Chip.Removable` for et aktivt filter som kan
fjernes, `Chip.Button` for en handling som «Tøm alle filtre». Ikke bruk chip til meny, navigasjon eller
status.

- **Bare kort tekst, helst ett eller to ord.** Ikke ikoner, tall eller `Badge` i chipen. Antall og status
  vises med `Badge` ved siden av, en kategori som ikke kan velges med `Tag`.
- **Valgt chip har tykkere tekst** enn en chip som ikke er valgt. `Chip.Checkbox` og `Chip.Radio` holder av
  bredden for den tykke teksten, så chipen står stille når den velges. Det virker bare for tekst: et element
  i chipen (eller `asChild`) får ikke holdt av bredden, og chipen flytter seg når den velges.
- **Tekst og variabler kan blandes** (`Kategori: {navn}`).

## Farger

- Sett farge med `data-color` (`primary`, `neutral`, `success`, `warning`, `danger`, `info`, `accent` og
  palettfargene) og eventuelt `data-color-variant` (`default`, `subtle`, `tinted`, `base`).
- I CSS: `var(--ds-color-…)`. Aldri hex-verdier. Fargene bytter verdi i mørk modus, hex-verdier gjør ikke det.
- Trenger du fargenavnene i TypeScript, importer `DataColor` fra `@kystverket/styrbord` eller
  fargelistene fra `@kystverket/styrbord-tokens/colors`. Ikke skriv en egen union av fargenavn.

## Typografi

- `Heading` med `level` for dokumentstrukturen og `data-size` for størrelsen. Hold overskriftsnivåene i
  rekkefølge (én `level={1}` per side).
- `Paragraph` for brødtekst. `data-size`, `data-weight` (`regular | medium | semibold`) og
  `data-color-variant="subtle"` for dempet tekst.
- Inne i tekst: `<span>` med de samme data-attributtene. `Text` og `Body` finnes ikke lenger.

## Sider

- `Header` og `Footer` rundt innholdet, `PageHeading` for sidetittelen.
- Saksbehandlingsløsninger med liste og detaljvisning: `SaksbehandlingShell`.
- Hele sideoppsett finnes under [mønstre](patterns/README.md).

## Utgått

Komponenter som eksporteres med `Deprecated` foran navnet (`DeprecatedCard`, `DeprecatedDetails` …) og
`Box` skal ikke brukes i ny kode. Se [migrering-v2.md](migrering-v2.md) for hva som erstatter dem.
