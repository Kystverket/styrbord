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
- **Valider steget på «Neste steg».** Bare feltene på steget valideres, og brukeren kommer ikke videre før de er
  rettet. «Må fylles ut»-feil vises først når brukeren har trykket «Neste steg» på det steget.
- **`ErrorSummary` rett over knappene**, som i Søknadsskjema, og den tar fokus. Lastes siden på nytt for hvert
  steg, flytt den til toppen.
- **Flytt fokus til overskriften på det nye steget** når brukeren går fram eller tilbake. Da leser skjermleseren
  hvor hen er, og siden ruller til toppen av steget.
- **Knapper** (se `knapper.md` i veiledningen): «Neste steg» (`filled`) først og «Forrige steg»
  (`outline`) etter. Første steg har ingen «Forrige steg». Siste steg har «Send inn» i stedet for «Neste steg».
  På liten skjerm står knappene under hverandre.
- **«Forrige steg» validerer ikke**, og ingenting brukeren har fylt ut, forsvinner.
- **Bare steg brukeren har vært gjennom, kan klikkes i `Stepper`.** Steg foran er ikke validert ennå.
- **Siste steg er «Se gjennom»**: `Summary` med én del per steg, med samme navn som i `Stepper`, og «Endre svar»
  som tar brukeren til steget. Valgfrie felt som står tomme, vises som «Ikke oppgitt».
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
  <Heading level={1} data-size="lg">
    Søknad om farvannsskilt
  </Heading>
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

      {/* feltene på steget */}

      {/* ErrorSummary her, rett over knappene */}

      <Surface horizontal="screen-sm" gap={4} align="start">
        <Button type="submit" variant="filled">
          {sisteSteg ? 'Send inn' : 'Neste steg'}
        </Button>
        {steg > 0 && (
          <Button type="button" variant="outline" onClick={() => gaaTil(steg - 1)}>
            Forrige steg
          </Button>
        )}
      </Surface>
    </Surface>
  </form>
</Surface>;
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
