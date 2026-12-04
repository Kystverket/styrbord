var K=Object.defineProperty;var a=(e,t)=>K(e,"name",{value:t,configurable:!0});import{r as u,j as n,d as k,aZ as M,H as v,P as q,aq as E,aX as G,at as N,aB as $,a_ as J,am as U,aD as g,ah as X}from"./iframe-D43B1CCs.js";import"./preload-helper-WZGGo0DI.js";const Y={navn:"",epost:"",kommune:"",tiltak:"",startdato:void 0,beskrivelse:"",bekreftet:!1},Z=["navn","epost","kommune","tiltak","startdato","beskrivelse","bekreftet"],i=a(e=>`soknad-${e}`,"fieldId"),Q=[{value:"4601",label:"Bergen"},{value:"1508",label:"Ålesund"},{value:"5501",label:"Tromsø"},{value:"1804",label:"Bodø"}],W=[{value:"kai",label:"Kai eller brygge"},{value:"mudring",label:"Mudring"},{value:"kabel",label:"Kabel eller rør i sjø"}],V=a(()=>{const e=new Date;return e.setHours(0,0,0,0),e},"startOfToday"),ee=a(e=>e===""||e===void 0||e===!1,"isEmpty"),h=a(e=>{const t={};return e.navn.trim()||(t.navn="Skriv inn navnet ditt"),e.epost.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.epost.trim())||(t.epost="E-postadressen må ha med @ og et domene, for eksempel navn@firma.no"):t.epost="Skriv inn e-postadressen din",e.kommune||(t.kommune="Velg kommunen tiltaket skal gjøres i"),e.tiltak||(t.tiltak="Velg hvilken type tiltak du søker om"),e.startdato?e.startdato<V()&&(t.startdato="Startdatoen kan ikke være tilbake i tid"):t.startdato="Velg når arbeidet skal starte",e.beskrivelse.trim().length<20&&(t.beskrivelse="Beskrivelsen må ha minst 20 tegn"),e.bekreftet||(t.bekreftet="Bekreft at opplysningene er riktige før du sender"),t},"validate"),B=a((e,t,s)=>{const o={...e};return s?o[t]=s:delete o[t],o},"withError"),_=a(()=>{const[e,t]=u.useState(Y),[s,o]=u.useState({}),[y,I]=u.useState(!1),[S,O]=u.useState(!1),x=u.useRef(null),l=a(r=>m=>{const p={...e,[r]:m};t(p),s[r]&&o(P=>B(P,r,h(p)[r]))},"change"),d=a(r=>()=>{!y&&ee(e[r])||o(m=>B(m,r,h(e)[r]))},"blur"),z=a(r=>{r.preventDefault();const m=h(e);if(I(!0),o(m),Object.keys(m).length>0){requestAnimationFrame(()=>{var p;return(p=x.current)==null?void 0:p.focus()});return}O(!0)},"handleSubmit"),j=y?Z.filter(r=>s[r]):[];return n.jsxs(n.Fragment,{children:[n.jsx("div",{role:"status",children:S&&n.jsx(k,{width:"form",children:n.jsxs(M,{"data-color":"success",title:"Søknaden er sendt",children:["Du får svar på e-post til ",e.epost,". Vanlig saksbehandlingstid er fire uker."]})})}),!S&&n.jsx("form",{onSubmit:z,noValidate:!0,children:n.jsxs(k,{width:"form",gap:8,children:[n.jsxs(k,{gap:2,children:[n.jsx(v,{level:1,"data-size":"lg",children:"Søknad om tiltak i sjø"}),n.jsx(q,{children:"Alle feltene må fylles ut."})]}),n.jsxs(k,{gap:5,children:[n.jsx(v,{level:2,"data-size":"sm",children:"Om deg"}),n.jsx(E,{id:i("navn"),label:"Fullt navn",autoComplete:"name",value:e.navn,onChange:l("navn"),onBlur:d("navn"),error:s.navn}),n.jsx(E,{id:i("epost"),label:"E-post",description:"Vi sender svaret på søknaden hit.",type:"email",autoComplete:"email",value:e.epost,onChange:l("epost"),onBlur:d("epost"),error:s.epost})]}),n.jsxs(k,{gap:5,children:[n.jsx(v,{level:2,"data-size":"sm",children:"Om tiltaket"}),n.jsx(G,{id:i("kommune"),label:"Kommune",placeholder:"Velg kommune",options:Q,value:e.kommune,onChange:l("kommune"),onBlur:d("kommune"),error:s.kommune}),n.jsx(N,{id:i("tiltak"),label:"Type tiltak",options:W,value:e.tiltak,onChange:a(r=>l("tiltak")(String(r)),"onChange"),onBlur:d("tiltak"),error:s.tiltak}),n.jsx($,{id:i("startdato"),label:"Planlagt oppstart",minDate:V(),value:e.startdato,onChange:l("startdato"),onBlur:d("startdato"),error:s.startdato}),n.jsx(J,{id:i("beskrivelse"),label:"Beskrivelse av tiltaket",description:"Hva skal gjøres, og hvor lenge varer arbeidet?",maxLength:1e3,value:e.beskrivelse,onChange:l("beskrivelse"),onBlur:d("beskrivelse"),error:s.beskrivelse})]}),n.jsx(U,{id:i("bekreftet"),label:"Jeg bekrefter at opplysningene er riktige",checked:e.bekreftet,onChange:a(r=>l("bekreftet")(r.target.checked),"onChange"),error:s.bekreftet}),j.length>0&&n.jsxs(g,{ref:x,children:[n.jsx(g.Heading,{children:"For å sende søknaden må du rette opp dette:"}),n.jsx(g.List,{children:j.map(r=>n.jsx(g.Item,{children:n.jsx(g.Link,{href:`#${i(r)}`,children:s[r]})},r))})]}),n.jsx(k,{horizontal:!0,children:n.jsx(X,{type:"submit",variant:"filled",children:"Send søknad"})})]})})]})},"Soknadsskjema");_.__docgenInfo={description:"",methods:[],displayName:"Soknadsskjema"};const ne=`# Søknadsskjema

Et skjema med gruppering, feil som vises når brukeren forlater et felt eller sender inn, og feiloppsummering over send-knappen som tar fokus.

## Når du bruker mønsteret

Når brukeren skal fylle ut og sende inn noe som blir behandlet videre: søknader, meldinger, registreringer.
Er skjemaet langt nok til at brukeren mister oversikten, del det i steg med \`Stepper\`. Reglene er de samme,
men knappene blir «Neste steg» og «Forrige steg» (se \`knapper.md\` i veiledningen). Mønsteret Stegskjema viser
hvordan.

Mønsteret sier hvordan skjemaet skal oppføre seg og hvordan Styrbord-komponentene settes sammen. _Hvordan_ du
validerer (egne funksjoner, react-hook-form, zod, på serveren) bestemmer applikasjonen.

## Regler

Bygger på Designsystemets retningslinjer for [feilmeldinger](https://designsystemet.no/no/patterns/errors),
[påkrevde og valgfrie felt](https://designsystemet.no/no/patterns/required-and-optional-fields) og
[knapper](https://designsystemet.no/no/patterns/button-placement-and-order).

- **Feil vises når brukeren forlater feltet eller sender inn, aldri mens hen skriver.** «Må fylles ut»-feil
  vises først når brukeren prøver å sende inn; å tabbe seg gjennom et tomt felt er ikke en feil. En feil
  forsvinner i det øyeblikket den er rettet.
- **\`ErrorSummary\` rett over send-knappen**, med én lenke per feil i samme rekkefølge som feltene. Står
  skjemaet over flere sider som lastes på nytt, flytt den til toppen.
- **Fokus flyttes til oppsummeringen** når innsendingen stopper.
- **Send-knappen er aldri deaktivert**, og den er skjemaets eneste hovedhandling, til venstre.
- **Er alle feltene påkrevd, står det én gang øverst**, og feltene merkes ikke. Er noen valgfrie, merk bare
  dem, og skriv øverst at resten må fylles ut (se \`skjema.md\`).
- **Feilmeldingen sier hva brukeren skal gjøre**, med nøkkelordet fra ledeteksten tidlig: «Beskrivelsen må ha
  minst 20 tegn», ikke «Feltet er ikke fylt ut korrekt».
- **\`autoComplete\` og \`type\`** der det finnes en passende verdi.
- **Grupper med overskrift** (\`Heading level={2}\`), og \`Surface width="form"\` rundt det hele.

## Slik settes det sammen

### Skjelett

\`noValidate\` slår av nettleserens egne feilbobler, så bare våre meldinger vises.

\`\`\`tsx
import { Button, Heading, Paragraph, Surface } from '@kystverket/styrbord';

<form onSubmit={handleSubmit} noValidate>
  <Surface width="form" gap={8}>
    <Surface gap={2}>
      <Heading level={1} data-size="lg">
        Søknad om tiltak i sjø
      </Heading>
      <Paragraph>Alle feltene må fylles ut.</Paragraph>
    </Surface>

    <Surface gap={5}>
      <Heading level={2} data-size="sm">
        Om deg
      </Heading>
      {/* feltene */}
    </Surface>

    {/* ErrorSummary her, rett over knappen */}

    <Surface horizontal>
      <Button type="submit" variant="filled">
        Send søknad
      </Button>
    </Surface>
  </Surface>
</form>;
\`\`\`

### Felt

Hvert felt trenger en \`id\` som er unik på siden, fordi feiloppsummeringen lenker til den. \`error\` viser
meldingen under feltet og kobler den til feltet for skjermlesere. Styrbords felt tar \`onChange(value)\` med
selve verdien, ikke en event.

\`\`\`tsx
<TextInput
  id="soknad-epost"
  label="E-post"
  type="email"
  autoComplete="email"
  value={epost}
  onChange={setEpost}
  onBlur={() => validerFelt('epost')}
  error={feil.epost}
/>
\`\`\`

\`Checkbox\` og \`Switch\` er Designsystemets og gir en vanlig \`ChangeEvent\`: \`onChange={(e) => setBekreftet(e.target.checked)}\`.

### Feiloppsummering

Vis den bare etter et innsendingsforsøk, med feilene i samme rekkefølge som feltene. Lenketeksten er den
samme som meldingen på feltet.

\`\`\`tsx
import { type ComponentRef, useRef } from 'react';
import { ErrorSummary } from '@kystverket/styrbord';

const summaryRef = useRef<ComponentRef<typeof ErrorSummary>>(null);

// I submit-handleren, når valideringen feiler. Vent én frame, så oppsummeringen er rendret.
requestAnimationFrame(() => summaryRef.current?.focus());

// feilListe: [{ id: 'soknad-epost', melding: 'Skriv inn e-postadressen din' }, …] i feltenes rekkefølge
const oppsummering = feilListe.length > 0 && (
  <ErrorSummary ref={summaryRef}>
    <ErrorSummary.Heading>For å sende søknaden må du rette opp dette:</ErrorSummary.Heading>
    <ErrorSummary.List>
      {feilListe.map(({ id, melding }) => (
        <ErrorSummary.Item key={id}>
          <ErrorSummary.Link href={\`#\${id}\`}>{melding}</ErrorSummary.Link>
        </ErrorSummary.Item>
      ))}
    </ErrorSummary.List>
  </ErrorSummary>
);
\`\`\`

### Kvittering

Elementet med \`role="status"\` må finnes på siden før kvitteringen settes inn, ellers er det ikke sikkert
skjermleseren leser den opp.

\`\`\`tsx
<div role="status">
  {sendt && (
    <Alert data-color="success" title="Søknaden er sendt">
      Du får svar på e-post til {epost}.
    </Alert>
  )}
</div>
\`\`\`

## Komponenter

\`TextInput\`, \`Select\`, \`BorderedRadioGroup\`, \`Datepicker\`, \`TextArea\`, \`Checkbox\`, \`ErrorSummary\`, \`Button\`,
\`Alert\`, \`Surface\`, \`Heading\`, \`Paragraph\`.

## Kjent begrensning

\`BorderedRadioGroup\` legger \`id\` på gruppen, ikke på en radioknapp. Lenken i feiloppsummeringen ruller
derfor til gruppen, men flytter ikke fokus inn i den.
`,{expect:b,userEvent:F,within:te}=__STORYBOOK_MODULE_TEST__,oe={title:"Patterns/Forms/Søknadsskjema",component:_,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:ne.replace(/^# .*\n/,"")}}}},f={},c={play:a(async({canvasElement:e})=>{const t=te(e);await F.click(t.getByRole("button",{name:"Send søknad"}));const o=(await t.findByText("For å sende søknaden må du rette opp dette:")).closest("[tabindex]");await b(o).toHaveFocus(),await b(t.getByRole("link",{name:"Skriv inn navnet ditt"})).toHaveAttribute("href","#soknad-navn"),await F.click(t.getByRole("link",{name:"Skriv inn navnet ditt"})),await b(t.getByLabelText("Fullt navn")).toHaveFocus()},"play")},ie=["Default","TomInnsending"];var R,w,H;f.parameters={...f.parameters,docs:{...(R=f.parameters)==null?void 0:R.docs,source:{originalSource:"{}",...(H=(w=f.parameters)==null?void 0:w.docs)==null?void 0:H.source}}};var C,T,L,A,D;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Send søknad'
    }));
    const summary = await canvas.findByText('For å sende søknaden må du rette opp dette:');
    const summaryRoot = summary.closest('[tabindex]');
    await expect(summaryRoot).toHaveFocus();
    await expect(canvas.getByRole('link', {
      name: 'Skriv inn navnet ditt'
    })).toHaveAttribute('href', '#soknad-navn');
    await userEvent.click(canvas.getByRole('link', {
      name: 'Skriv inn navnet ditt'
    }));
    await expect(canvas.getByLabelText('Fullt navn')).toHaveFocus();
  }
}`,...(L=(T=c.parameters)==null?void 0:T.docs)==null?void 0:L.source},description:{story:"Tom innsending: feiloppsummeringen vises, tar fokus og lenker til hvert felt.",...(D=(A=c.parameters)==null?void 0:A.docs)==null?void 0:D.description}}};export{f as Default,c as TomInnsending,ie as __namedExportsOrder,oe as default};
