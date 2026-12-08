# Stegskjema

Et skjema delt i steg med `Stepper`, der hvert steg valideres når brukeren trykker «Neste steg», og siste steg
er en oppsummering med `Summary` der brukeren kan gå tilbake og endre svar før hen sender inn.

## Når du bruker mønsteret

Når skjemaet er så langt at brukeren mister oversikten på én side, når spørsmålene bygger på tidligere svar,
eller når brukeren bør gjøre én ting om gangen. Er skjemaet kort nok til én side, bruk
mønsteret Søknadsskjema og del det i grupper med overskrift i stedet.

Reglene for felt, feilmeldinger og feiloppsummering er de samme som i Søknadsskjema og
`skjema.md` i veiledningen. Her står bare det som kommer i tillegg når skjemaet har steg. Hvordan du
validerer og holder på verdiene mellom stegene, bestemmer applikasjonen.

## Regler

- **Ett steg, én ting.** Spørsmålene på samme steg hører sammen. `Stepper` viser hvor brukeren er, med korte
  navn på stegene, og over overskriften står «Steg 2 av 3».
- **Bare steg brukeren har vært gjennom, kan klikkes i `Stepper`.** Steg foran er ikke validert ennå.
- **Valider steget på «Neste steg».** Bare feltene på steget valideres, og brukeren kommer ikke videre før de er
  rettet. «Må fylles ut»-feil vises først når brukeren har trykket «Neste steg» på det steget.
- **`ErrorSummary` øverst på steget, under overskriften**, som i Søknadsskjema, og den tar fokus.
- **Flytt fokus til overskriften på det nye steget** når brukeren går fram eller tilbake. Da leser skjermleseren
  hvor hen er, og siden ruller til toppen av steget.
- **Knapper** (se `knapper.md` i veiledningen): gruppen står til venstre, med «Forrige steg» (`outline`) til
  venstre og «Neste steg» (`filled`) til høyre. På liten skjerm står knappene under hverandre og fyller hele
  bredden, med «Neste steg» øverst. Rekkefølgen i koden er den samme som på skjermen, så tabulatorrekkefølgen
  følger det brukeren ser. Første steg har ingen «Forrige steg». Siste steg har «Send inn» i stedet for «Neste
  steg».
- **«Forrige steg» validerer ikke**, og ingenting brukeren har fylt ut, forsvinner.
- **Siste steg er «Se gjennom»**: `Summary` med én del per steg, med samme navn som i `Stepper`, og «Endre svar»
  som tar brukeren til steget. Valgfrie felt som står tomme, vises som «Ikke oppgitt».
- **«Send inn» validerer ikke på nytt i skjemaet.** Brukeren kommer bare til siste steg gjennom stegene før, så
  alt er validert der. Valider likevel på serveren.
- **Oppfølgingsspørsmål** står rett etter valget som viser dem. Et skjult felt valideres ikke, vises ikke i
  oppsummeringen og sendes ikke inn.
- **Valgfrie felt:** merk bare de valgfrie, med `optional`, og skriv én gang under skjemaets tittel at alle
  andre felt må fylles ut (se `skjema.md` i veiledningen).

## Slik settes det sammen

### Skjelett

Hvert steg er sin egen `<form>`, og «Neste steg» eller «Send inn» er submit-knappen, så Enter i et felt gjør
det samme. `step` i `Stepper` teller fra 0.

```tsx
import { Button, Heading, Paragraph, Stepper, Surface } from '@kystverket/styrbord';

<Surface width="form" gap={8}>
  <Surface gap={2}>
    <Heading level={1} data-size="lg">
      Søknad om farvannsskilt
    </Heading>
    <Paragraph>Alle felt må fylles ut, utenom felt merket «Valgfritt».</Paragraph>
  </Surface>
  <Stepper step={steg} steps={stegListe} />

  <form onSubmit={nesteSteg} noValidate>
    <Surface gap={8}>
      <Surface gap={1}>
        <Paragraph data-size="sm">
          Steg {steg + 1} av {antallSteg}
        </Paragraph>
        <Heading level={2} data-size="md" ref={overskriftRef} tabIndex={-1}>
          Om søkeren
        </Heading>
      </Surface>

      {/* ErrorSummary her, under overskriften på steget */}

      {/* feltene på steget */}

      {/* knappene, se «Knappene» under */}
    </Surface>
  </form>
</Surface>;
```

### Knappene

På stor skjerm står «Forrige steg» til venstre for «Neste steg», på liten skjerm under. For at rekkefølgen i koden
skal være den samme som på skjermen, står «Forrige steg» to ganger. `show` og `hide` på `Surface` skjuler den ene
med `display: none`, så den heller ikke finnes for skjermlesere eller tabulator. Bruker du ikke `Surface`, gjør det
samme med en media query.

På liten skjerm fyller knappene hele bredden. `Button` har ingen breddeprop, og `.ds-button` har
`width: fit-content`, så det trengs litt CSS med samme brytepunkt som `horizontal="screen-sm"` (640px).

```tsx
const forrige = (
  <Button type="button" variant="outline" onClick={() => gaaTil(steg - 1)} className={classes.knapp}>
    Forrige steg
  </Button>
);

<Surface horizontal="screen-sm" gap={4} className={classes.knapper}>
  {steg > 0 && <Surface show="screen-sm">{forrige}</Surface>}
  <Button type="submit" variant="filled" className={classes.knapp}>
    {sisteSteg ? 'Send inn' : 'Neste steg'}
  </Button>
  {steg > 0 && <Surface hide="screen-sm">{forrige}</Surface>}
</Surface>;
```

```css
@media (width < 640px) {
  .knapper .knapp {
    width: 100%;
  }
}
```

### Bytte steg

`tabIndex={-1}` lar overskriften få fokus fra koden uten å bli et tabulatorstopp. Vent én frame, så den nye
overskriften er rendret.

```tsx
const overskriftRef = useRef<HTMLHeadingElement>(null);

const gaaTil = (nyttSteg: number) => {
  setSteg(nyttSteg);
  requestAnimationFrame(() => overskriftRef.current?.focus());
};
```

### Stepper

Gi `onClick` bare til stegene før det brukeren står på. Steg uten `onClick` er ikke knapper.

```tsx
<Stepper
  step={steg}
  steps={[
    { label: 'Søker', onClick: steg > 0 ? () => gaaTil(0) : undefined },
    { label: 'Tiltak', onClick: steg > 1 ? () => gaaTil(1) : undefined },
    { label: 'Se gjennom' },
  ]}
/>
```

### Se gjennom

En rad med `title` og `editButton` starter en ny del. `ariaLabel` sier hvilket steg knappen gjelder, siden
alle heter «Endre svar».

```tsx
import { Summary } from '@kystverket/styrbord';

<Summary
  rows={[
    {
      title: 'Søker',
      editButton: { label: 'Endre svar', ariaLabel: 'Endre svar om søker', onClick: () => gaaTil(0) },
    },
    { label: 'Fullt navn', value: navn },
    { label: 'Organisasjonsnummer', value: orgnr || 'Ikke oppgitt' },
    {
      title: 'Tiltak',
      editButton: { label: 'Endre svar', ariaLabel: 'Endre svar om tiltak', onClick: () => gaaTil(1) },
    },
    { label: 'Hva søker du om?', value: tiltak },
  ]}
/>;
```

Feiloppsummering, felt og kvittering settes sammen som i mønsteret Søknadsskjema.

## Komponenter

`Stepper`, `Summary`, `TextInput`, `BorderedRadioGroup`, `TextArea`, `ErrorSummary`, `Button`, `Alert`,
`Surface`, `Heading`, `Paragraph`.

## Kjente begrensninger

- `Stepper` sier ikke til skjermlesere hvilket steg som er det gjeldende. Derfor står «Steg 2 av 3» som tekst
  over overskriften.
- Overskriftene i `Summary` har ikke et nivå du kan sette. De blir `h2`, på samme nivå som overskriften på
  steget.
- `BorderedRadioGroup` legger `id` på gruppen, ikke på en radioknapp. Lenken i feiloppsummeringen ruller
  derfor til gruppen, men flytter ikke fokus inn i den.
