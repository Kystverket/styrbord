# Innlogging

Et eksempel på en innloggingsside: et kort midt på siden, med e-post og enten en engangskode på e-post eller et
passord. Det er ment som et utgangspunkt, ikke en fasit. Tilpass innloggingsmåte, tekster, lenker og det som skjer
etterpå til din egen løsning.

## Oppsett

- **Kortet** er en `Surface` med `data-color="neutral"`, `data-color-variant="default"`, ramme og `radius="lg"`,
  maks 30 rem bred, midt på en side med bakgrunnen `--ds-color-primary-background-default`.
- **Knapper og lenker i kortet trenger `data-color="primary"`**, ellers arver de `neutral` fra kortet.
- **Knappene fyller kortets bredde.** `Button` har `width: fit-content`, så sett `width: 100%` i CSS, med en
  selektor som er sterkere enn én klasse (for eksempel `.kort .knapp`).

## Tilgjengelighet

`TextInput` kobler label og feilmelding til feltet selv. Dette må du gjøre selv:

- **Sett `type` og `autoComplete`**, så nettleseren og passordbehandleren kan fylle ut, og telefonen kan foreslå
  koden (WCAG 1.3.5):

  | Felt                | `type`     | `autoComplete`     |
  | ------------------- | ---------- | ------------------ |
  | E-post, engangskode | `email`    | `email`            |
  | E-post, passord     | `email`    | `username`         |
  | Passord             | `password` | `current-password` |
  | Nytt passord        | `password` | `new-password`     |
  | Engangskode         | `text`     | `one-time-code`    |

  Gi kodefeltet `inputMode="numeric"`. Ikke bruk `type="number"`: det kan fjerne nuller foran.

- **Ikke gjør det vanskelig å lime inn.** Ikke blokker innliming i passord- eller kodefeltet, og ikke del koden opp
  i én boks per siffer (WCAG 3.3.8).
- **Gi «Logg inn» `type="submit"`.** `Button` er `type="button"` som standard, og uten det sender ikke Enter
  skjemaet.
- **Ikke deaktiver «Logg inn».** Vis feilen når brukeren trykker i stedet.
- **Flytt fokus dit brukeren skal videre**: til kodefeltet når det kommer til, tilbake til e-posten med «Bruk en
  annen e-postadresse», og til feltet ved én feil eller `ErrorSummary` ved flere.
- **Bruk `readOnly`, ikke `disabled`, på e-posten** når koden er sendt. Da kan den fortsatt nås med tab og leses
  av skjermleseren.
- **Vis avvist innlogging i et `Alert` inni et `role="alert"`-element som finnes fra start**, så det blir lest
  opp. Ikke si om det var e-posten eller passordet som var feil, og ikke tøm feltene.
- **Har koden en tidsfrist**, si hvor lenge den varer, og la brukeren be om en ny (WCAG 2.2.1).

## Slik settes det sammen

### Kortet

```tsx
import { Heading, Paragraph, Surface } from '@kystverket/styrbord';

<Surface align="center" className={classes.side} px={4} py={18}>
  {/* .side { background: var(--ds-color-primary-background-default); } */}
  <Surface
    className={classes.kort} // width: 100%; max-width: 30rem;
    data-color="neutral"
    data-color-variant="default"
    border-style="solid"
    radius="lg"
    px={10}
    py={10}
    gap={6}
  >
    <Surface gap={2}>
      <Heading level={1} data-size="md">
        Logg inn
      </Heading>
      <Paragraph data-color-variant="subtle">Vi sender en engangskode til e-postadressen din.</Paragraph>
    </Surface>
    <form onSubmit={handleSubmit} noValidate>
      {/* feltene og knappene */}
    </form>
  </Surface>
</Surface>;
```

### Engangskode

```tsx
import { Button, Surface, TextInput } from '@kystverket/styrbord';

<Surface gap={8}>
  <Surface gap={5}>
    <TextInput
      id="innlogging-epost"
      label="E-postadresse"
      type="email"
      autoComplete="email"
      readOnly={steg === 'kode'}
      value={epost}
      onChange={setEpost}
      error={feil.epost}
    />
    {steg === 'kode' && (
      <TextInput
        id="innlogging-kode"
        label="Engangskode"
        description={`Vi har sendt en engangskode til ${epost}.`}
        inputMode="numeric"
        autoComplete="one-time-code"
        value={kode}
        onChange={setKode}
        error={feil.kode}
      />
    )}
  </Surface>

  <Surface gap={2}>
    <Button type="submit" variant="filled" data-color="primary" size="lg" className={classes.knapp}>
      {steg === 'epost' ? 'Send engangskode' : 'Logg inn'}
    </Button>
    {steg === 'kode' && (
      <Button type="button" variant="ghost" data-color="primary" onClick={byttEpost} className={classes.knapp}>
        Bruk en annen e-postadresse
      </Button>
    )}
  </Surface>
</Surface>;
```

`Button` har `width: fit-content`, så bredden settes i CSS, med en selektor som er sterkere enn én klasse:

```css
.kort .knapp {
  width: 100%;
}
```

Flytt fokus til kodefeltet når det kommer til, og tilbake til e-posten med «Bruk en annen e-postadresse»:

```tsx
useEffect(() => {
  if (!forsteRender) document.getElementById(`innlogging-${steg}`)?.focus();
}, [steg]);
```

### Passord

```tsx
<TextInput
  id="innlogging-epost"
  label="E-postadresse"
  type="email"
  autoComplete="username"
  value={epost}
  onChange={setEpost}
  onBlur={() => validerFelt('epost')}
  error={feil.epost}
/>
<TextInput
  id="innlogging-passord"
  label="Passord"
  type="password"
  autoComplete="current-password"
  value={passord}
  onChange={setPassord}
  onBlur={() => validerFelt('passord')}
  error={feil.passord}
/>
```

### Én feil eller flere

```tsx
// I submit-handleren. ugyldige: feltene med feil, i feltenes rekkefølge.
if (ugyldige.length > 1) {
  requestAnimationFrame(() => oppsummeringRef.current?.focus());
  return;
}
if (ugyldige.length === 1) {
  document.getElementById(`innlogging-${ugyldige[0]}`)?.focus();
  return;
}
```

### Avvist innlogging

```tsx
import { Alert } from '@kystverket/styrbord';

<div role="alert">
  {avvist && (
    <Alert data-color="danger" title="Vi fant ingen bruker med den e-postadressen og det passordet">
      Sjekk at du har skrevet riktig, eller tilbakestill passordet.
    </Alert>
  )}
</div>;
```

### Hjelp

```tsx
import { Divider, Link, Paragraph } from '@kystverket/styrbord';

<Divider />
<Paragraph className={classes.hjelp} data-color-variant="subtle"> {/* text-align: center */}
  Problemer med å logge inn?
  <br />
  <Link href="/ny-bruker" data-color="primary">Opprett en bruker</Link> eller <Link href="/glemt-passord" data-color="primary">tilbakestill passordet</Link>
</Paragraph>
```

## Komponenter

`TextInput`, `ErrorSummary`, `Alert`, `Button`, `Divider`, `Link`, `Surface`, `Heading`, `Paragraph`.
