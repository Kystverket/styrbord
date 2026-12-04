# Innlogging

Et kort skjema på én side med e-post og passord, der feil i feltene vises på feltet og feil fra serveren vises
som et varsel som ikke sier hvilket av feltene som er feil.

## Når du bruker mønsteret

Når en løsning har egen innlogging med e-post og passord. Det samme gjelder andre korte skjemaer der alle
feltene og knappen får plass på skjermen samtidig, som et søk eller en kode på e-post. Lengre skjemaer følger
mønsteret Søknadsskjema.

## Regler

Reglene i `skjema.md` og `knapper.md` i veiledningen gjelder også her. Dette er det som er særlig for
innlogging:

- **`type` og `autoComplete`**: `type="email"` + `autoComplete="username"` på e-post og `type="password"` +
  `autoComplete="current-password"` på passordet. Da kan passordbehandleren fylle ut begge. Bruk
  `new-password` når brukeren lager et passord.
- **Én feil: fokus til feltet.** Er det bare én feil, står meldingen på feltet, og fokus flyttes dit. Er det
  flere, vises `ErrorSummary` rett over knappen og tar fokus.
- **Feil e-post eller passord er ikke en feltfeil.** Serveren vet ikke hvilket av dem som er feil, og skal ikke
  si det. Vis et `Alert data-color="danger"` i et `role="alert"`-element som finnes fra start, rett over
  knappen. Si hva brukeren kan gjøre: sjekke det hen har skrevet, eller tilbakestille passordet. Varselet
  forsvinner når brukeren begynner å skrive igjen.
- **Ikke tøm feltene** når innloggingen avvises. Brukeren skal kunne rette en skrivefeil.
- **«Logg inn» til venstre, i vanlig bredde**, som andre hovedhandlinger, ikke over hele skjemaets bredde.
- **«Tilbakestill passordet» og «Opprett en bruker» er lenker** (`Link`), fordi de går til andre sider. De står
  under knappen, skilt fra skjemaet med `Divider`.

## Slik settes det sammen

### Feltene

```tsx
import { TextInput } from '@kystverket/styrbord';

<TextInput
  id="innlogging-epost"
  label="E-post"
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
import { Divider, Link, Paragraph, Surface } from '@kystverket/styrbord';

<Divider />
<Surface gap={2}>
  <Paragraph>Problemer med å logge inn?</Paragraph>
  <Paragraph>
    <Link href="/glemt-passord">Tilbakestill passordet</Link> eller <Link href="/ny-bruker">opprett en bruker</Link>.
  </Paragraph>
</Surface>
```

## Komponenter

`TextInput`, `ErrorSummary`, `Alert`, `Button`, `Divider`, `Link`, `Surface`, `Heading`, `Paragraph`.
