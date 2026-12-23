# Knapper

Bygger på Designsystemets mønster for
[plassering, rekkefølge og språk i knapper](https://designsystemet.no/no/patterns/button-placement-and-order).

## Styrbord og Designsystemet

Designsystemet omtaler knapper som primær, sekundær og tertiær. I Styrbord er det `variant`:

| Designsystemet | Styrbord            |
| -------------- | ------------------- |
| Primær         | `variant="filled"`  |
| Sekundær       | `variant="outline"` |
| Tertiær        | `variant="ghost"`   |

## Plassering og rekkefølge

- Bare de knappene situasjonen trenger. Én hovedhandling (`filled`) per visning.
- **Til venstre**, ikke til høyre. Det er lettere å finne, særlig med forstørrelse eller redusert synsfelt.
- Rekkefølge: primær, sekundær, tertiær. Fra venstre mot høyre på stor skjerm, ovenfra og ned på liten.
  Unntaket er «Forrige steg» i skjemaer med steg (se under).
- Tabulatorrekkefølgen følger den visuelle rekkefølgen. Ikke bytt om DOM-en eller `tabIndex` for å få en knapp
  først.
- Det samme gjelder i `Dialog` og `Popover`. Krysset øverst til høyre i en dialog gjør det samme som Esc og
  klikk utenfor. Må brukeren svare, skal det minst inngripende valget være standard.

## Skjemaer

- **Én side:** «Send inn» er normalt den eneste hovedhandlingen. På liten skjerm fyller den hele bredden.
- **Flere steg:**
  - Første steg har ingen «Forrige steg»-knapp, heller ikke en deaktivert.
  - Senere steg: «Forrige steg» (`outline`) til venstre og «Neste steg» (`filled`) til høyre, i en gruppe som
    står til venstre. På liten skjerm står knappene under hverandre og fyller hele bredden, med «Neste steg»
    øverst. Rekkefølgen i koden skal være den samme som på skjermen (se mønsteret Stegskjema).
  - Siste steg: «Forrige steg» (`outline`) til venstre og «Send inn» (`filled`) til høyre.
  - Skriv «Forrige steg», ikke «Tilbake».
- Andre valg, som «Fortsett senere» eller «Slett skjemaet», står ikke i samme gruppe som Neste/Forrige.

## Tekst på knappen

- Si hva som skjer: «Send søknad», «Signer», «Lagre endringer». Kort, helst tre ord eller færre, og start
  med et verb.
- Unngå «OK» og «Avbryt» når et mer presist ord finnes. En dialog som spør «Vil du avslutte uten å lagre?»
  får knappene «Avslutt uten å lagre» og «Fortsett redigering», ikke «OK» og «Avbryt».
- **«Avbryt» betyr at ingenting lagres eller endres.** Kan brukeren miste noe, spør først: «Vil du avbryte?
  Endringene du har gjort, blir ikke lagret.» Vil du tilby noe annet, si det: «Lagre og fortsett senere».

## Ikonknapper og lukkeknapper

- **Ikonknapper lages med `IconButton`**, ikke `<Button icon>`. Den gir ikonet riktig størrelse og krever et
  `aria-label`.
- **Ikonknapper er som oftest `ghost` og nøytrale** (`data-color="neutral"`). Det gjelder også lukkeknapper og
  «flere valg»-knapper med prikker (⋮). En hovedhandling er oftest en knapp med tekst.
- **Lukkeknappen har kryss-ikon og et `aria-label` som sier hva som lukkes** («Lukk panel»), også når du lager
  den selv, for eksempel i en `Popover`.
- **Tips:** På en farget flate kan ikonknappen følge flatens fargeskala, slik krysset i `Alert` gjør.

## Knapp eller lenke?

- `Button` når noe skjer på siden: sende, lagre, åpne en dialog.
- `Link` når brukeren går til en annen side. Se [lenker.md](lenker.md).
