import { type ComponentRef, type SyntheticEvent, useRef, useState } from 'react';
import { Alert, Button, Divider, ErrorSummary, Heading, Link, Paragraph, Surface, TextInput } from '~/main';

type Values = { epost: string; passord: string };
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const fieldOrder: Field[] = ['epost', 'passord'];
const fieldId = (field: Field) => `innlogging-${field}`;

export const validate = (values: Values): Errors => {
  const errors: Errors = {};
  if (!values.epost.trim()) errors.epost = 'Skriv inn e-postadressen din';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.epost.trim()))
    errors.epost = 'E-postadressen må ha med @ og et domene, for eksempel navn@firma.no';
  if (!values.passord) errors.passord = 'Skriv inn passordet ditt';
  return errors;
};

export type InnloggingProps = {
  /** Står for serveren i demoen: svarer om e-post og passord hører sammen. */
  godkjenn?: (epost: string, passord: string) => boolean;
};

export const Innlogging = ({ godkjenn = () => true }: InnloggingProps) => {
  const [values, setValues] = useState<Values>({ epost: '', passord: '' });
  const [shown, setShown] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [avvist, setAvvist] = useState(false);
  const [innlogget, setInnlogget] = useState(false);
  const summaryRef = useRef<ComponentRef<typeof ErrorSummary>>(null);

  const change = (field: Field) => (value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setAvvist(false);
    if (shown[field]) setShown((prev) => ({ ...prev, [field]: validate(next)[field] }));
  };

  const blur = (field: Field) => () => {
    if (!attempted && !values[field]) return;
    setShown((prev) => ({ ...prev, [field]: validate(values)[field] }));
  };

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    const errors = validate(values);
    setAttempted(true);
    setShown(errors);
    const invalid = fieldOrder.filter((field) => errors[field]);
    if (invalid.length > 1) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (invalid.length === 1) {
      // Én feil trenger ingen oppsummering: fokus rett på feltet, der meldingen står.
      document.getElementById(fieldId(invalid[0]))?.focus();
      return;
    }
    if (!godkjenn(values.epost, values.passord)) {
      setAvvist(true);
      return;
    }
    setInnlogget(true);
  };

  const summaryFields = attempted ? fieldOrder.filter((field) => shown[field]) : [];

  return (
    <Surface width="form" gap={8}>
      {/* Statusområdene finnes fra start, så meldingene som settes inn, blir lest opp. */}
      <div role="status">
        {innlogget && (
          <Alert data-color="success" title="Du er logget inn">
            I en ekte løsning sendes brukeren videre dit hen skulle.
          </Alert>
        )}
      </div>
      {!innlogget && (
        <form onSubmit={handleSubmit} noValidate>
          <Surface gap={8}>
            <Surface gap={2}>
              <Heading level={1} data-size="lg">
                Logg inn
              </Heading>
              <Paragraph>Alle feltene må fylles ut.</Paragraph>
            </Surface>

            <Surface gap={5}>
              {/* autoComplete="username" og "current-password" lar passordbehandleren fylle ut begge. */}
              <TextInput
                id={fieldId('epost')}
                label="E-post"
                type="email"
                autoComplete="username"
                value={values.epost}
                onChange={change('epost')}
                onBlur={blur('epost')}
                error={shown.epost}
              />
              <TextInput
                id={fieldId('passord')}
                label="Passord"
                type="password"
                autoComplete="current-password"
                value={values.passord}
                onChange={change('passord')}
                onBlur={blur('passord')}
                error={shown.passord}
              />
            </Surface>

            {/* Feil e-post eller passord gjelder ikke ett felt, og vi sier ikke hvilket av dem som er feil. */}
            <div role="alert">
              {avvist && (
                <Alert data-color="danger" title="Vi fant ingen bruker med den e-postadressen og det passordet">
                  Sjekk at du har skrevet riktig, eller tilbakestill passordet.
                </Alert>
              )}
            </div>

            {summaryFields.length > 1 && (
              <ErrorSummary ref={summaryRef}>
                <ErrorSummary.Heading>For å logge inn må du rette opp dette:</ErrorSummary.Heading>
                <ErrorSummary.List>
                  {summaryFields.map((field) => (
                    <ErrorSummary.Item key={field}>
                      <ErrorSummary.Link href={`#${fieldId(field)}`}>{shown[field]}</ErrorSummary.Link>
                    </ErrorSummary.Item>
                  ))}
                </ErrorSummary.List>
              </ErrorSummary>
            )}

            <Surface horizontal>
              <Button type="submit" variant="filled">
                Logg inn
              </Button>
            </Surface>

            <Divider />

            {/* Lenker, ikke knapper: de går til andre sider. */}
            <Surface gap={2}>
              <Paragraph>Problemer med å logge inn?</Paragraph>
              <Paragraph>
                <Link href="#">Tilbakestill passordet</Link> eller <Link href="#">opprett en bruker</Link>.
              </Paragraph>
            </Surface>
          </Surface>
        </form>
      )}
    </Surface>
  );
};
