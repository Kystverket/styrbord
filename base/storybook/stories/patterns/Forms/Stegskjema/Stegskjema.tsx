import { type ComponentRef, type SyntheticEvent, useRef, useState } from 'react';
import {
  Alert,
  BorderedRadioGroup,
  Button,
  ErrorSummary,
  Heading,
  Paragraph,
  Stepper,
  Summary,
  type SummaryRowProps,
  Surface,
  TextArea,
  TextInput,
} from '~/main';
import classes from './Stegskjema.module.css';

// Bygger på Søknadsskjema-mønsteret: samme regler for feilmeldinger og oppsummering, men delt i steg.
// Knappene følger docs/knapper.md: «Neste steg» først, «Forrige steg» etter, ingen «Forrige steg» på første steg.

type Values = {
  navn: string;
  epost: string;
  telefon: string;
  orgnr: string;
  tiltak: string;
  storrelse: string;
  gjelder: string;
  beskrivelse: string;
};

type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const initialValues: Values = {
  navn: '',
  epost: '',
  telefon: '',
  orgnr: '',
  tiltak: '',
  storrelse: '',
  gjelder: '',
  beskrivelse: '',
};

// Hvert steg har en kort etikett til Stepper og oppsummeringen, en overskrift og feltene sine i den
// rekkefølgen de står. Feiloppsummeringen følger samme rekkefølge.
const steps: { label: string; heading: string; fields: Field[] }[] = [
  { label: 'Søker', heading: 'Om søkeren', fields: ['navn', 'epost', 'telefon', 'orgnr'] },
  { label: 'Tiltak', heading: 'Om tiltaket', fields: ['tiltak', 'storrelse', 'gjelder', 'beskrivelse'] },
  { label: 'Se gjennom', heading: 'Se gjennom og send inn', fields: [] },
];

const lastStep = steps.length - 1;

// id-ene må være unike på siden: ErrorSummary.Link peker på dem med href="#id".
const fieldId = (field: Field) => `steg-${field}`;

const tiltakstyper = [
  { value: 'farvannsskilt', label: 'Farvannsskilt' },
  { value: 'navigasjonsinnretning', label: 'Navigasjonsinnretning' },
];

const storrelser = [
  { value: 'LS0', label: 'LS 0 (kanaler og trange farvann)' },
  { value: 'LS1', label: 'LS 1 (opptil 200 meter)' },
  { value: 'MS', label: 'MS (200 til 500 meter)' },
  { value: 'SS', label: 'SS (over 500 meter)' },
];

const gjelderValg = [
  { value: 'nytt', label: 'Ny' },
  { value: 'endring', label: 'Endring av eksisterende' },
  { value: 'fjerning', label: 'Fjerning' },
];

const labelFor = (options: { value: string; label: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? '';

// Felt som bare vises etter et bestemt valg. Et skjult felt valideres ikke, vises ikke i oppsummeringen og
// skal ikke sendes inn, selv om verdien ligger igjen i tilstanden.
const isVisible = (values: Values, field: Field) => field !== 'storrelse' || values.tiltak === 'farvannsskilt';

// Validering er en ren funksjon av verdiene. Hvert steg viser bare feilene for sine egne felt.
export const validate = (values: Values): Errors => {
  const errors: Errors = {};
  if (!values.navn.trim()) errors.navn = 'Skriv inn navnet ditt';
  if (!values.epost.trim()) errors.epost = 'Skriv inn e-postadressen din';
  else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(values.epost.trim()))
    errors.epost = 'E-postadressen må ha med @ og et domene, for eksempel navn@firma.no';
  // Godta mellomrom, bindestrek og landskode i stedet for å kreve ett format.
  const telefon = values.telefon.replace(/[\s-]/g, '').replace(/^(\+|00)47/, '');
  if (!telefon) errors.telefon = 'Skriv inn telefonnummeret ditt';
  else if (!/^\d{8}$/.test(telefon)) errors.telefon = 'Telefonnummeret må ha åtte siffer';
  // Valgfritt: tomt er greit, men fyller brukeren det ut, må det være riktig.
  const orgnr = values.orgnr.replace(/\s/g, '');
  if (orgnr && !/^\d{9}$/.test(orgnr)) errors.orgnr = 'Organisasjonsnummeret må ha ni siffer';
  if (!values.tiltak) errors.tiltak = 'Velg hva du søker om';
  if (isVisible(values, 'storrelse') && !values.storrelse) errors.storrelse = 'Velg størrelsen på farvannsskiltet';
  if (!values.gjelder) errors.gjelder = 'Velg hva søknaden gjelder';
  if (values.beskrivelse.trim().length < 20) errors.beskrivelse = 'Beskrivelsen må ha minst 20 tegn';
  return errors;
};

const stepErrors = (values: Values, step: number): Errors => {
  const errors = validate(values);
  return Object.fromEntries(steps[step].fields.filter((field) => errors[field]).map((field) => [field, errors[field]]));
};

const withError = (errors: Errors, field: Field, message: string | undefined): Errors => {
  const next = { ...errors };
  if (message) next[field] = message;
  else delete next[field];
  return next;
};

// Svarene demoen starter med når den åpner på gjennomgangen. Organisasjonsnummer står tomt, så
// oppsummeringen viser «Ikke oppgitt».
const exampleValues: Values = {
  navn: 'Kari Nordmann',
  epost: 'kari@example.no',
  telefon: '+47 912 34 567',
  orgnr: '',
  tiltak: 'farvannsskilt',
  storrelse: 'LS1',
  gjelder: 'nytt',
  beskrivelse: 'Skiltet markerer en ny bro over sundet.',
};

type StegskjemaProps = {
  /**
   * Bare for demoen: vis første steg slik det ser ut etter «Neste steg» med tomme felt, med
   * feiloppsummering og feil på feltene.
   */
  visFeil?: boolean;
  /** Bare for demoen: start på gjennomgangen, med svarene fylt ut. */
  visGjennomgang?: boolean;
};

export const Stegskjema = ({ visFeil = false, visGjennomgang = false }: StegskjemaProps) => {
  const [values, setValues] = useState<Values>(visGjennomgang ? exampleValues : initialValues);
  const [step, setStep] = useState(visGjennomgang ? lastStep : 0);
  // Feilene som vises, som i Søknadsskjema. «Må fylles ut»-feil vises først når brukeren har trykket
  // «Neste steg» på steget, så det huskes per steg.
  const [shown, setShown] = useState<Errors>(() => (visFeil ? stepErrors(initialValues, 0) : {}));
  const [attempted, setAttempted] = useState<Set<number>>(() => {
    if (visGjennomgang) return new Set(steps.map((_, index) => index).slice(0, lastStep));
    return new Set(visFeil ? [0] : []);
  });
  const [sent, setSent] = useState(false);
  const summaryRef = useRef<ComponentRef<typeof ErrorSummary>>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const goTo = (target: number) => {
    setStep(target);
    // Nytt steg er nytt innhold på samme side. Flytt fokus til overskriften, så skjermleseren leser hvor
    // brukeren er, og siden ruller dit. Vent én frame, for overskriften får ny tekst først etter setStep.
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const change =
    <F extends Field>(field: F) =>
    (value: Values[F]) => {
      const next = { ...values, [field]: value };
      setValues(next);
      const errors = validate(next);
      setShown((prev) => {
        let updated = prev[field] ? withError(prev, field, errors[field]) : prev;
        // Et valg kan skjule et felt. Da forsvinner feilen på det også.
        for (const hidden of steps[step].fields.filter((f) => updated[f] && !isVisible(next, f)))
          updated = withError(updated, hidden, undefined);
        return updated;
      });
    };

  const blur = (field: Field) => () => {
    if (!attempted.has(step) && !values[field]) return;
    setShown((prev) => withError(prev, field, validate(values)[field]));
  };

  // «Neste steg» og «Send inn» er submit-knappen i hvert sitt steg, så Enter i et felt gjør det samme.
  const handleNext = (event: SyntheticEvent) => {
    event.preventDefault();
    const errors = stepErrors(values, step);
    setAttempted((prev) => new Set(prev).add(step));
    setShown((prev) => {
      const next = { ...prev };
      for (const field of steps[step].fields) delete next[field];
      return { ...next, ...errors };
    });
    if (Object.keys(errors).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (step === lastStep) {
      // Brukeren kommer bare til siste steg ved å trykke «Neste steg» på hvert steg før, og Stepper
      // lar hen bare hoppe bakover. Da er alt validert her. Valider likevel på serveren.
      setSent(true);
      return;
    }
    goTo(step + 1);
  };

  const summaryFields = attempted.has(step) ? steps[step].fields.filter((field) => shown[field]) : [];

  // Oppsummeringen har én del per steg, med samme navn som i Stepper, og «Endre svar» tar brukeren
  // tilbake til steget. Valgfrie felt som står tomme, vises som «Ikke oppgitt», ikke som en tom rad.
  const editButton = (target: number) => ({
    label: 'Endre svar',
    ariaLabel: `Endre svar om ${steps[target].label.toLowerCase()}`,
    onClick: () => goTo(target),
  });
  const summaryRows: SummaryRowProps[] = [
    { title: steps[0].label, editButton: editButton(0) },
    { label: 'Fullt navn', value: values.navn },
    { label: 'E-post', value: values.epost },
    { label: 'Telefonnummer', value: values.telefon },
    { label: 'Organisasjonsnummer', value: values.orgnr || 'Ikke oppgitt' },
    { title: steps[1].label, editButton: editButton(1) },
    { label: 'Hva søker du om?', value: labelFor(tiltakstyper, values.tiltak) },
    ...(isVisible(values, 'storrelse')
      ? [{ label: 'Størrelse på farvannsskiltet', value: labelFor(storrelser, values.storrelse) }]
      : []),
    { label: 'Hva gjelder søknaden?', value: labelFor(gjelderValg, values.gjelder) },
    { label: 'Virkning for sikkerhet og ferdsel', value: values.beskrivelse },
  ];

  return (
    <>
      <div role="status">
        {sent && (
          <Surface width="form">
            <Alert data-color="success" title="Søknaden er sendt">
              Du får svar på e-post til {values.epost}. Vanlig saksbehandlingstid er fire uker.
            </Alert>
          </Surface>
        )}
      </div>
      {!sent && (
        <Surface width="form" gap={8}>
          <Surface gap={2}>
            <Heading level={1} data-size="lg">
              Søknad om farvannsskilt
            </Heading>
            {/* Noen felt er valgfrie. Da står det én gang her, og bare de valgfrie feltene merkes. */}
            <Paragraph>Alle felt må fylles ut, utenom felt merket «Valgfritt».</Paragraph>
          </Surface>

          {/* Bare steg brukeren har vært gjennom, kan klikkes. Steg foran er ikke validert ennå. */}
          <Stepper
            step={step}
            steps={steps.map((item, index) => ({
              label: item.label,
              onClick: index < step ? () => goTo(index) : undefined,
            }))}
          />

          <form onSubmit={handleNext} noValidate>
            <Surface gap={8}>
              <Surface gap={1}>
                <Paragraph data-size="sm">
                  Steg {step + 1} av {steps.length}
                </Paragraph>
                {/* tabIndex={-1}: overskriften kan få fokus fra koden, men er ikke et tabulatorstopp. */}
                <Heading level={2} data-size="md" ref={headingRef} tabIndex={-1}>
                  {steps[step].heading}
                </Heading>
              </Surface>

              {/* Øverst på steget, under overskriften, som i Søknadsskjema. Den tar fokus når steget stopper. */}
              {summaryFields.length > 0 && (
                <ErrorSummary ref={summaryRef}>
                  <ErrorSummary.Heading>For å gå videre må du rette opp dette:</ErrorSummary.Heading>
                  <ErrorSummary.List>
                    {summaryFields.map((field) => (
                      <ErrorSummary.Item key={field}>
                        <ErrorSummary.Link href={`#${fieldId(field)}`}>{shown[field]}</ErrorSummary.Link>
                      </ErrorSummary.Item>
                    ))}
                  </ErrorSummary.List>
                </ErrorSummary>
              )}

              {step === 0 && (
                <Surface gap={5}>
                  <TextInput
                    id={fieldId('navn')}
                    label="Fullt navn"
                    autoComplete="name"
                    value={values.navn}
                    onChange={change('navn')}
                    onBlur={blur('navn')}
                    error={shown.navn}
                  />
                  <TextInput
                    id={fieldId('epost')}
                    label="E-post"
                    description="Vi sender svaret på søknaden hit."
                    type="email"
                    autoComplete="email"
                    value={values.epost}
                    onChange={change('epost')}
                    onBlur={blur('epost')}
                    error={shown.epost}
                  />
                  <TextInput
                    id={fieldId('telefon')}
                    label="Telefonnummer"
                    type="tel"
                    autoComplete="tel"
                    value={values.telefon}
                    onChange={change('telefon')}
                    onBlur={blur('telefon')}
                    error={shown.telefon}
                  />
                  <TextInput
                    id={fieldId('orgnr')}
                    label="Organisasjonsnummer"
                    optional
                    description="Fyll ut hvis du søker på vegne av et foretak."
                    inputMode="numeric"
                    value={values.orgnr}
                    onChange={change('orgnr')}
                    onBlur={blur('orgnr')}
                    error={shown.orgnr}
                  />
                </Surface>
              )}

              {step === 1 && (
                <Surface gap={5}>
                  <BorderedRadioGroup
                    id={fieldId('tiltak')}
                    label="Hva søker du om?"
                    options={tiltakstyper}
                    value={values.tiltak}
                    onChange={(value) => change('tiltak')(String(value))}
                    onBlur={blur('tiltak')}
                    error={shown.tiltak}
                  />
                  {/* Et oppfølgingsspørsmål står rett etter valget som viser det. */}
                  {isVisible(values, 'storrelse') && (
                    <BorderedRadioGroup
                      id={fieldId('storrelse')}
                      label="Størrelse på farvannsskiltet"
                      options={storrelser}
                      value={values.storrelse}
                      onChange={(value) => change('storrelse')(String(value))}
                      onBlur={blur('storrelse')}
                      error={shown.storrelse}
                    />
                  )}
                  <BorderedRadioGroup
                    id={fieldId('gjelder')}
                    label="Hva gjelder søknaden?"
                    options={gjelderValg}
                    value={values.gjelder}
                    onChange={(value) => change('gjelder')(String(value))}
                    onBlur={blur('gjelder')}
                    error={shown.gjelder}
                  />
                  <TextArea
                    id={fieldId('beskrivelse')}
                    label="Beskriv tiltakets virkning for sikkerhet og ferdsel på sjøen"
                    maxLength={500}
                    value={values.beskrivelse}
                    onChange={change('beskrivelse')}
                    onBlur={blur('beskrivelse')}
                    error={shown.beskrivelse}
                  />
                </Surface>
              )}

              {step === lastStep && <Summary rows={summaryRows} />}

              {/* Gruppen står til venstre. På stor skjerm står «Forrige steg» til venstre og «Neste steg» til høyre.
              På liten skjerm står knappene under hverandre, med «Neste steg» øverst. «Forrige steg» står derfor
              to ganger, og den som ikke vises, er skjult med display: none (show/hide på Surface). Da følger
              tabulatorrekkefølgen det brukeren ser, på begge skjermstørrelser. På liten skjerm fyller
              knappene hele bredden. */}
              <Surface horizontal="screen-sm" gap={4} className={classes.knapper}>
                {step > 0 && (
                  <Surface show="screen-sm">
                    <Button type="button" variant="outline" onClick={() => goTo(step - 1)} className={classes.knapp}>
                      Forrige steg
                    </Button>
                  </Surface>
                )}
                <Button type="submit" variant="filled" className={classes.knapp}>
                  {step === lastStep ? 'Send inn' : 'Neste steg'}
                </Button>
                {step > 0 && (
                  <Surface hide="screen-sm">
                    <Button type="button" variant="outline" onClick={() => goTo(step - 1)} className={classes.knapp}>
                      Forrige steg
                    </Button>
                  </Surface>
                )}
              </Surface>
            </Surface>
          </form>
        </Surface>
      )}
    </>
  );
};
