# Skjemaer

Mønsteret [Søknadsskjema](patterns/Forms/Soknadsskjema/README.md) viser det meste av dette i ett komplett
skjema. Start med det når du lager et nytt skjema. [Stegskjema](patterns/Forms/Stegskjema/README.md) viser
det samme delt i steg med oppsummering til slutt, og [Innlogging](patterns/Forms/Innlogging/README.md) et kort
skjema med feil fra serveren.

Retningslinjene bygger på Designsystemets mønstre for
[feilmeldinger](https://designsystemet.no/no/patterns/errors),
[påkrevde og valgfrie felt](https://designsystemet.no/no/patterns/required-and-optional-fields) og
[dato og klokkeslett](https://designsystemet.no/no/patterns/date-and-time), oversatt til Styrbords komponenter.

## Felt

| Behov                               | Komponent                                                      |
| ----------------------------------- | -------------------------------------------------------------- |
| Kort tekst, e-post, telefon         | `TextInput` (sett `type`, `inputMode`, `autoComplete`)         |
| Tall                                | `NumberInput`                                                  |
| Lang tekst                          | `TextArea` (med `maxLength` får den tegnteller)                |
| Ett valg av få (2–5)                | `BorderedRadioGroup`                                           |
| Ett valg av få, med ikon            | `RadioCardGroup` (store kort)                                  |
| Ett valg av mange                   | `Select`, eller `Suggestion` når listen er lang                |
| Flere valg                          | `Checkbox` med `useCheckboxGroup`, eller `BorderedToggleGroup` |
| Ja/nei som får virkning med en gang | `Switch`                                                       |
| Dato og klokkeslett                 | Se [egen seksjon](#dato-og-klokkeslett)                        |
| Filer                               | `FileUploader`                                                 |
| Formatert tekst                     | `RichTextArea`                                                 |

Styrbords felt er kontrollerte: `value` og `onChange(value)`, der `onChange` får selve verdien. De har
`label`, `description`, `error`, `onBlur` og `id`, og de fleste har `required` og `optional`. `Checkbox` og
`Switch` er Designsystemets og bruker vanlige events.

### Valg som kort

`RadioCardGroup` viser alternativene som store kort med ikon og tekst, for eksempel fire fjes for hvor fornøyd
brukeren er. Det er en vanlig radiogruppe under panseret, så gruppenavnet, valgt verdi og piltastene virker som
i `BorderedRadioGroup`. Lag ikke dette selv med knapper.

```tsx
<RadioCardGroup
  label="Hvor fornøyd er du med tjenesten?"
  value={rating}
  onChange={setRating}
  error={ratingError}
  options={[
    { value: 1, label: 'Svært misfornøyd', icon: 'sentiment_very_dissatisfied' },
    { value: 2, label: 'Misfornøyd', icon: 'sentiment_dissatisfied' },
    { value: 3, label: 'Fornøyd', icon: 'sentiment_satisfied' },
    { value: 4, label: 'Svært fornøyd', icon: 'sentiment_very_satisfied' },
  ]}
/>
```

- **Teksten bærer meningen.** Ikonet er pynt og skjules for skjermlesere, så `label` må si alt.
- I stedet for et ikon-id kan `icon` være et eget element: et bilde, en SVG, en illustrasjon. Et `<img>` eller
  `<svg>` får ikonets høyde og beholder formatet; høyden endres med `--radio-card-media-size`. Gi bildet
  `alt=""`, og legg ikke noe interaktivt i kortet.

```tsx
{ value: 'sjark', label: 'Sjark', icon: <img src={sjarkBilde} alt="" /> }
```

- Hold `label` kort. `description` på et alternativ leses opp som en del av navnet.
- Bruk kortene for få alternativer (2–5). Uten ikon gir `BorderedRadioGroup` det samme med mindre plass.

### Felt uten synlig ledetekst

Et felt skal alltid ha et tilgjengelig navn. Når ledeteksten står et annet sted på skjermen, for eksempel i
kolonneoverskriften i en tabell eller på første rad i en liste med like rader, gi feltet likevel `label` og sett
`hideLabel`. Labelen skjules visuelt, men leses opp og er koblet til feltet. Lag ikke egen `<label>` utenfor
feltet, og skjul ikke Styrbords label med egen CSS.

```tsx
<NumberInput label={`Kostnad, ${rad.navn}`} hideLabel value={rad.kostnad} onChange={...} />
```

`hideLabel` finnes på `TextInput`, `NumberInput`, `TextArea`, `Select`, `Suggestion`, `Datepicker`, `TimePicker`
og `DateTimePicker`. `TextInput`, `NumberInput` og `TextArea` tar også `aria-label`, `aria-labelledby` og
`aria-describedby`, som sendes til `<input>`. Bruk dem når navnet eller beskrivelsen allerede står i et annet
element med id; `aria-describedby` slås sammen med koblingene feltet selv lager til beskrivelse og feilmelding.
Foretrekk `label` med `hideLabel` framfor `aria-label`: da kommer «Valgfritt» fra `optional` med i navnet.

## Spør om minst mulig

- Spør bare om det tjenesten faktisk trenger. Da blir det sjelden valgfrie felt.
- Ikke for mange spørsmål på én side, og spørsmålene på samme side hører sammen.
- Gi brukeren det hen trenger å vite **før** hen begynner, ikke bak et spørsmålstegn.
- Godta ulike skrivemåter for telefonnummer, datoer og lignende i stedet for å kreve ett format.
- La brukeren gå tilbake og endre, og pause eller avbryte.

## Påkrevd og valgfritt

- **Alle feltene er påkrevd:** skriv det én gang øverst («Alle feltene må fylles ut»), og ikke merk feltene.
  Har skjemaet bare ett felt, kan det stå i spørsmålet eller beskrivelsen.
- **Noen er påkrevd, noen valgfrie:** merk bare de valgfrie feltene, med «Valgfritt» etter ledeteksten. Skriv
  én gang under skjemaets tittel, eller øverst på hvert steg, at resten må fylles ut: «Alle felt må fylles ut,
  utenom felt merket "Valgfritt"». De fleste feltene er påkrevd, så det gir mindre å lese. Dette er Kystverkets
  retningslinje og avviker fra Designsystemets mønster, som merker hvert felt.
- Merk ikke påkrevde felt: ingen stjerne, «Obligatorisk», «Påkrevd» eller «Må fylles ut».

I Styrbord gir `optional` merket «Valgfritt» og `required` merket «Må fylles ut». Etter retningslinjen over
bruker du bare `optional`: `required` merker hvert påkrevde felt.

## Feilmeldinger

### Når de vises

- Når brukeren **forlater feltet** (`onBlur`), trykker **Neste** eller **sender inn**. Aldri mens hen skriver.
- «Må fylles ut»-feil vises ikke før brukeren har prøvd å gå videre. Å tabbe seg gjennom et tomt felt er ikke
  en feil, og tastaturbrukere må gjøre nettopp det.
- En feil forsvinner i det øyeblikket den er rettet, både fra feltet og fra oppsummeringen.

### Hvor de vises

- **På feltet**, med `error`. Styrbords felt viser den under feltet med ikon og rød farge, og kobler den til
  feltet (`aria-invalid`, `aria-describedby`).
- **I `ErrorSummary`** når det er flere feil, **øverst**: under overskriften og teksten om hvilke felt som må
  fylles ut, eller under overskriften på steget i et skjema med steg.
- Oppsummeringen har alle feilene på siden eller steget, i samme rekkefølge som feltene. Hver feil er en
  `ErrorSummary.Link` med `href="#<feltets id>"`, og lenketeksten er den samme som feilmeldingen på feltet.
- **Flytt fokus til oppsummeringen** når innsendingen stopper (`ref` + `focus()`).
- **Deaktiver ikke send-knappen** for å hindre innsending. Vis oppsummeringen i stedet.

### Feil som gjelder flere felt

- Når en feil skyldes et annet felt (sluttdato før startdato), merk alle feltene det gjelder, og si hvilket
  felt feilen kommer fra og hvordan den rettes.
- I en gruppe der minst ett felt må fylles ut, blir hele gruppen rød med én melding under. En feil i ett av
  feltene vises bare under det feltet.

### Formulering

- Kort, vennlig og konkret. Si hva brukeren skal gjøre: «Skriv inn e-postadressen din», ikke «Feltet er ikke
  fylt ut korrekt» eller «Ugyldig verdi».
- Gjenta nøkkelordet fra ledeteksten, og tidlig i meldingen.
- Bestemt form når feltet har et fast navn («Postnummeret må ha fire siffer»), ubestemt når navnet er en
  variabel («Postnummer må ha 4 siffer»).

### Informasjon som ikke er en feil

Noe brukeren bør vite, men som ikke stopper hen (for eksempel at et navn allerede er i bruk), vises med
`Alert data-color="info"` eller `"success"` etter at hen har fylt inn, ikke som feil.

## Dato og klokkeslett

Start med hva tjenesten trenger å vite, og be ikke om mer presisjon enn det. Bruk Styrbords datofelt framfor en
egenutviklet datovelger.

| Behov                                       | Løsning                                                                                                           |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Dato brukeren kan (fødselsdato, utløpsdato) | Tre `TextInput` for dag, måned og år i en `Fieldset`, med `inputMode="numeric"` og `autoComplete="bday-day"` osv. |
| Dato i nær fortid eller framtid             | `Datepicker`                                                                                                      |
| Start- og sluttdato                         | To `Datepicker` i riktig rekkefølge. Valider at slutt ikke er før start, og si hvordan feilen rettes              |
| Klokkeslett eller tidsrom                   | `TimePicker`, eller to merket «Fra kl.» og «Til kl.»                                                              |
| Omtrentlig tidspunkt                        | `Select` for måned og år                                                                                          |
| Få, faste tidspunkt (ledige timer)          | `BorderedRadioGroup`. Vis bare ledige tider, ikke deaktiverte                                                     |
| Relativt tidspunkt (påminnelse)             | `Select` med for eksempel «1 time før», «1 dag før»                                                               |

- Ikke bruk `type="number"` til dag, måned eller år: tallfelt har piler og validering som ikke passer.
- `Datepicker`, `TimePicker` og `DateTimePicker` er tekstfelt med fast format (`dd.mm.åååå`, `tt:mm`), uavhengig
  av operativsystemet. Brukeren kan skrive med eller uten skilletegn (`24122026`, `1430`), og knappen i feltet
  åpner nettleserens egen velger (for klokkeslett bare der nettleseren har en). Ugyldig format, en dato som ikke
  finnes og verdier utenfor `minDate`/`maxDate` (`minTime`/`maxTime` i `TimePicker`) får innebygde feilmeldinger
  når feltet mister fokus. `onChange` får da `undefined`.
- Egen `error` erstatter de innebygde meldingene. Bruk den til regler komponenten ikke kjenner, som at sluttdato
  ikke er før startdato.
- `maxTime` før `minTime` i `TimePicker` gir et tidsrom over midnatt: 22:00–02:00 godtar både 23:00 og 01:00.

## Knapper og oppsett

- Bruk `Surface width="form"` rundt skjemaet, og del lange skjemaer i grupper med `Heading level={2}` eller i
  steg med `Stepper`.
- Sett `noValidate` på `<form>`, så nettleserens egne feilbobler ikke vises i tillegg.
- Knapperekkefølge, plassering og tekst: se [knapper.md](knapper.md).
- Bekreft innsendingen med `Alert data-color="success"` inne i et `role="status"`-element som finnes på siden
  fra start, så kvitteringen blir lest opp (se [varsler.md](varsler.md)).
