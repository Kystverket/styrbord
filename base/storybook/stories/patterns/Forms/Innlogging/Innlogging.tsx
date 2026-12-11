import { type ComponentRef, type ReactNode, type SyntheticEvent, useEffect, useRef, useState } from 'react';
import { Alert, Button, Divider, ErrorSummary, Heading, Link, Paragraph, Surface, TextInput } from '~/main';
import classes from './Innlogging.module.css';

// To måter å logge inn på, i samme kort:
// - engangskode: e-post først, så en kode brukeren får på e-post. Slik er innloggingen i selvbetjeningen.
// - passord: e-post og passord på én gang.

const epostFeil = (epost: string) => {
  if (!epost.trim()) return 'Skriv inn e-postadressen din';
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(epost.trim()))
    return 'E-postadressen må ha med @ og et domene, for eksempel navn@firma.no';
  return undefined;
};

const fieldId = (field: string) => `innlogging-${field}`;

export type InnloggingProps = {
  /** `engangskode`: e-post, så en kode på e-post. `passord`: e-post og passord. */
  metode?: 'engangskode' | 'passord';
  /** Står for serveren i demoen: svarer om koden eller passordet hører til e-postadressen. */
  godkjenn?: (epost: string, hemmelighet: string) => boolean;
  /**
   * Bare for demoen: start i en feiltilstand, så den kan vises på dokumentasjonssiden uten at noen fyller
   * ut skjemaet. `tom`: brukeren har sendt inn uten å fylle ut. `avvist`: koden eller passordet stemmer ikke.
   */
  visFeil?: 'tom' | 'avvist';
};

type DelProps = Required<Pick<InnloggingProps, 'godkjenn'>> & Pick<InnloggingProps, 'visFeil'>;

const eksempelEpost = 'kari@example.no';
const feilKode = 'Koden stemmer ikke. Sjekk at du har skrevet den riktig, eller be om en ny kode.';

// Kortet med overskriften. Står midt på siden, med skjemaet og eventuelle hjelpelenker inni.
// Ingressen under overskriften er dempet tekst: den forklarer, men skal ikke konkurrere med feltene.
// Siden bak kortet er beige (primary background-default), så det hvite kortet skiller seg ut.
const Kort = ({ ingress, children }: { ingress: string; children: ReactNode }) => (
  <Surface align="center" grow className={classes.side} px={4} py={18}>
    <Surface
      className={classes.kort}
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
        <Paragraph data-color-variant="subtle">{ingress}</Paragraph>
      </Surface>
      {children}
    </Surface>
  </Surface>
);

const Innlogget = () => (
  <Alert data-color="success" title="Du er logget inn">
    I en ekte løsning sendes brukeren videre dit hen skulle.
  </Alert>
);

const MedEngangskode = ({ godkjenn, visFeil }: DelProps) => {
  const avvist = visFeil === 'avvist';
  const [epost, setEpost] = useState(avvist ? eksempelEpost : '');
  const [kode, setKode] = useState(avvist ? '123456' : '');
  const [steg, setSteg] = useState<'epost' | 'kode'>(avvist ? 'kode' : 'epost');
  const [feil, setFeil] = useState<{ epost?: string; kode?: string }>(() => {
    if (visFeil === 'tom') return { epost: epostFeil('') };
    return avvist ? { kode: feilKode } : {};
  });
  const [provd, setProvd] = useState(visFeil !== undefined);
  const [innlogget, setInnlogget] = useState(false);
  const forsteRender = useRef(true);

  // Når steget bytter, flyttes fokus til feltet brukeren skal fylle ut nå: kodefeltet når det kommer til,
  // e-posten når brukeren vil bruke en annen adresse.
  useEffect(() => {
    if (forsteRender.current) {
      forsteRender.current = false;
      return;
    }
    document.getElementById(fieldId(steg))?.focus();
  }, [steg]);

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    if (steg === 'epost') {
      const melding = epostFeil(epost);
      setProvd(true);
      setFeil({ epost: melding });
      // Ett felt, én feil: fokus rett på feltet, der meldingen står. Ingen oppsummering.
      if (melding) return document.getElementById(fieldId('epost'))?.focus();
      setSteg('kode');
      return;
    }
    if (!kode.trim()) {
      setFeil({ kode: 'Skriv inn engangskoden fra e-posten' });
      return document.getElementById(fieldId('kode'))?.focus();
    }
    if (!godkjenn(epost, kode)) {
      // Serveren sier bare at koden ikke stemmer. Feltet beholder det brukeren skrev, så hen kan rette det.
      setFeil({ kode: feilKode });
      return document.getElementById(fieldId('kode'))?.focus();
    }
    setInnlogget(true);
  };

  const byttEpost = () => {
    setSteg('epost');
    setKode('');
    setFeil({});
  };

  return (
    <>
      <div role="status">{innlogget && <Innlogget />}</div>
      {!innlogget && (
        <Kort ingress="Vi sender en engangskode til e-postadressen din.">
          <form onSubmit={handleSubmit} noValidate>
            <Surface gap={8}>
              <Surface gap={5}>
                {/* readOnly, ikke disabled, på kode-steget: brukeren ser og kan lese hvor koden ble sendt. */}
                <TextInput
                  id={fieldId('epost')}
                  label="E-postadresse"
                  type="email"
                  autoComplete="email"
                  readOnly={steg === 'kode'}
                  value={epost}
                  onChange={(value) => {
                    setEpost(value);
                    if (feil.epost) setFeil({ epost: epostFeil(value) });
                  }}
                  onBlur={() => {
                    if (provd || epost) setFeil({ epost: epostFeil(epost) });
                  }}
                  error={feil.epost}
                />
                {steg === 'kode' && (
                  <TextInput
                    id={fieldId('kode')}
                    label="Engangskode"
                    description={`Vi har sendt en engangskode til ${epost}.`}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={kode}
                    onChange={(value) => {
                      setKode(value);
                      setFeil({});
                    }}
                    error={feil.kode}
                  />
                )}
              </Surface>

              {/* Knappene fyller kortets bredde, og hovedhandlingen står øverst. */}
              <Surface gap={2}>
                <Button type="submit" variant="filled" data-color="primary" size="lg" className={classes.knapp}>
                  {steg === 'epost' ? 'Send engangskode' : 'Logg inn'}
                </Button>
                {steg === 'kode' && (
                  <Button
                    type="button"
                    variant="ghost"
                    data-color="primary"
                    onClick={byttEpost}
                    className={classes.knapp}
                  >
                    Bruk en annen e-postadresse
                  </Button>
                )}
              </Surface>
            </Surface>
          </form>
        </Kort>
      )}
    </>
  );
};

type PassordFelt = 'epost' | 'passord';
const passordFelt: PassordFelt[] = ['epost', 'passord'];

const validerPassord = (verdier: Record<PassordFelt, string>) => ({
  epost: epostFeil(verdier.epost),
  passord: verdier.passord ? undefined : 'Skriv inn passordet ditt',
});

const MedPassord = ({ godkjenn, visFeil }: DelProps) => {
  const [verdier, setVerdier] = useState<Record<PassordFelt, string>>(
    visFeil === 'avvist' ? { epost: eksempelEpost, passord: 'feil-passord' } : { epost: '', passord: '' },
  );
  const [feil, setFeil] = useState<Partial<Record<PassordFelt, string>>>(() =>
    visFeil === 'tom' ? validerPassord({ epost: '', passord: '' }) : {},
  );
  const [provd, setProvd] = useState(visFeil !== undefined);
  const [avvist, setAvvist] = useState(visFeil === 'avvist');
  const [innlogget, setInnlogget] = useState(false);
  const summaryRef = useRef<ComponentRef<typeof ErrorSummary>>(null);

  const endre = (felt: PassordFelt) => (verdi: string) => {
    const neste = { ...verdier, [felt]: verdi };
    setVerdier(neste);
    setAvvist(false);
    if (feil[felt]) setFeil((forrige) => ({ ...forrige, [felt]: validerPassord(neste)[felt] }));
  };

  const blur = (felt: PassordFelt) => () => {
    if (!provd && !verdier[felt]) return;
    setFeil((forrige) => ({ ...forrige, [felt]: validerPassord(verdier)[felt] }));
  };

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    const alle = validerPassord(verdier);
    setProvd(true);
    setFeil(alle);
    const ugyldige = passordFelt.filter((felt) => alle[felt]);
    if (ugyldige.length > 1) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (ugyldige.length === 1) {
      // Én feil trenger ingen oppsummering: fokus rett på feltet, der meldingen står.
      document.getElementById(fieldId(ugyldige[0]))?.focus();
      return;
    }
    if (!godkjenn(verdier.epost, verdier.passord)) {
      setAvvist(true);
      return;
    }
    setInnlogget(true);
  };

  const oppsummering = provd ? passordFelt.filter((felt) => feil[felt]) : [];

  return (
    <>
      <div role="status">{innlogget && <Innlogget />}</div>
      {!innlogget && (
        <Kort ingress="Bruk e-postadressen og passordet du registrerte deg med.">
          <form onSubmit={handleSubmit} noValidate>
            {/* Feil e-post eller passord gjelder ikke ett felt, og vi sier ikke hvilket av dem som er feil.
                Statusområdet finnes fra start, så varselet blir lest opp. Det står utenfor Surface med gap,
                så det tomme elementet ikke gir et ekstra mellomrom. */}
            <div role="alert">
              {avvist && (
                <Surface pb={8}>
                  <Alert data-color="danger" title="Vi fant ingen bruker med den e-postadressen og det passordet">
                    Sjekk at du har skrevet riktig, eller tilbakestill passordet.
                  </Alert>
                </Surface>
              )}
            </div>

            <Surface gap={8}>
              {oppsummering.length > 1 && (
                <ErrorSummary ref={summaryRef}>
                  <ErrorSummary.Heading>For å logge inn må du rette opp dette:</ErrorSummary.Heading>
                  <ErrorSummary.List>
                    {oppsummering.map((felt) => (
                      <ErrorSummary.Item key={felt}>
                        <ErrorSummary.Link href={`#${fieldId(felt)}`}>{feil[felt]}</ErrorSummary.Link>
                      </ErrorSummary.Item>
                    ))}
                  </ErrorSummary.List>
                </ErrorSummary>
              )}

              <Surface gap={5}>
                {/* autoComplete="username" og "current-password" lar passordbehandleren fylle ut begge. */}
                <TextInput
                  id={fieldId('epost')}
                  label="E-postadresse"
                  type="email"
                  autoComplete="username"
                  value={verdier.epost}
                  onChange={endre('epost')}
                  onBlur={blur('epost')}
                  error={feil.epost}
                />
                <TextInput
                  id={fieldId('passord')}
                  label="Passord"
                  type="password"
                  autoComplete="current-password"
                  value={verdier.passord}
                  onChange={endre('passord')}
                  onBlur={blur('passord')}
                  error={feil.passord}
                />
              </Surface>

              <Surface>
                <Button type="submit" variant="filled" data-color="primary" size="lg" className={classes.knapp}>
                  Logg inn
                </Button>
              </Surface>
            </Surface>
          </form>

          <Divider />

          {/* Lenker, ikke knapper: de går til andre sider. */}
          <Paragraph className={classes.hjelp} data-color-variant="subtle">
            Problemer med å logge inn?
            <br />
            <Link href="#" data-color="primary">
              Opprett en bruker
            </Link>{' '}
            eller{' '}
            <Link href="#" data-color="primary">
              tilbakestill passordet
            </Link>
          </Paragraph>
        </Kort>
      )}
    </>
  );
};

export const Innlogging = ({ metode = 'engangskode', godkjenn = () => true, visFeil }: InnloggingProps) =>
  metode === 'engangskode' ? (
    <MedEngangskode godkjenn={godkjenn} visFeil={visFeil} />
  ) : (
    <MedPassord godkjenn={godkjenn} visFeil={visFeil} />
  );
