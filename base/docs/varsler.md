# Varsler og tilbakemeldinger

Når du bruker `Alert`, og hva du kan bruke i stedet. Feil i det brukeren har fylt inn er feilmeldinger: se
[skjema.md](skjema.md). Bygger på Designsystemets [Alert](https://designsystemet.no/no/components/docs/alert/overview),
[feilmeldinger](https://designsystemet.no/no/patterns/errors) og
[systemvarsler](https://designsystemet.no/no/patterns/systemnotifications).

## Vær sparsom med `Alert`

En `Alert` skal fange oppmerksomheten om noe brukeren ikke ventet og trenger å vite nå. Jo flere det er av dem,
jo mindre virker hver enkelt, og skjermleserbrukere blir avbrutt hver gang. Ser du flere `Alert` på samme side,
er det ofte et tegn på at noen av dem kan være noe annet. Unngå også `Alert` bare for å fremheve innhold.

Et viktig varsel bør ikke kunne lukkes (`onDismiss`). Kan det lukkes, vurder om det trengs i det hele tatt.

## Vurder heller

| Situasjon                                                                | Vurder                                                               |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Feil i ett felt                                                          | `error` på feltet                                                    |
| Flere feil i et skjema                                                   | `ErrorSummary`, se [skjema.md](skjema.md#feilmeldinger)              |
| Noe laster eller jobber                                                  | Statustekst i et `role="status"`-område, eventuelt med `Spinner`     |
| Informasjon som alltid står der                                          | Vanlig tekst, eller `Card` hvis den må skille seg ut                 |
| Handlingen lyktes, og resultatet synes på siden                          | Ingen melding. Resultatet er bekreftelsen                            |
| Handlingen lyktes, men det synes ikke                                    | `Alert data-color="success"` i et `role="status"`-område             |
| En handling brukeren startet, feilet i én del av siden                   | `Alert` nær den delen, med en vei videre (for eksempel «Prøv igjen») |
| Hele tjenesten er nede, eller siden finnes ikke (500, 404)               | Egen feilside                                                        |
| Brukeren må gjøre noe nå (blir logget ut, ulagrede data, et valg må tas) | `Dialog` (modal)                                                     |
| Viktig melding for hele tjenesten                                        | `Alert` øverst på siden                                              |
| Noe er feil i én del av tjenesten, resten virker                         | `Alert` der feilen er                                                |
| Brukeren kan ikke fortsette i denne delen                                | `Alert data-color="danger"` som står til feilen er løst              |
| Deler er utilgjengelige, men navigasjonen virker                         | `Alert data-color="warning"` øverst                                  |
| Informasjon: planlagt vedlikehold, ny versjon                            | `Alert data-color="info"`                                            |

- En `Alert` for hele tjenesten, rett over eller under `Header`, får `width="full"` og `border-style="none"`
  (ingen kant og rette hjørner).
- `Alert` som eneste innhold på en side er sjelden riktig. Da passer en feilside bedre.
- `Dialog` passer dårlig for meldinger som kommer ofte eller kan vente.
- Varsler om liv og helse går foran systemvarsler, og bør ikke se ut som dem.

## Feilsider

- **500:** si at feilen ikke skyldes noe brukeren gjorde, og tilby å prøve igjen eller gå tilbake.
- **404:** tilby søk, forslag til sider som ligner adressen brukeren prøvde, og lenke til forsiden.
- Ikke bruk en hel feilside når bare én funksjon feiler og resten virker.

## Tekst

- Si kort hva som skjedde, og hva brukeren kan gjøre. Finnes det et neste steg, legg det i meldingen som en
  knapp eller lenke.
- Gjør det klart at feilen er hos oss, ikke hos brukeren. «Beklager» og «dessverre» er greit.
- Si hvor brukeren får hjelp. Ta med feilkoden hvis brukerstøtte trenger den.
- Unngå «vennligst». Skriv «Du kan kontakte brukerstøtte».
- Vær forsiktig med humor.

## Kode og tilgjengelighet

- Et varsel som er der når siden lastes, trenger ingen ekstra attributter. Pass på overskriftsnivået.
- Et varsel som dukker opp etterpå, må leses opp:
  - `role="alert"` når det må avbryte brukeren (kritisk feil).
  - `role="status"` når det kan vente («Endringen er lagret», «Henter dokumentene …»).
  - Elementet med `role` må finnes på siden **før** meldingen settes inn, ellers leses den ikke opp. Legg
    rollen på et element rundt, ikke på `Alert` som settes inn:

```tsx
<div role="status">
  {loading && (
    <Surface horizontal align="center" gap={2}>
      <Spinner aria-hidden data-size="sm" />
      <Paragraph>Henter dokumentene …</Paragraph>
    </Surface>
  )}
</div>
```

- `Dialog` setter riktig rolle og fokus selv. Gi den en overskrift, og la fokus gå tilbake dit brukeren var
  når den lukkes.
