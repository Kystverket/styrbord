var G=Object.defineProperty;var a=(t,e)=>G(t,"name",{value:e,configurable:!0});import{r as u,j as n,d as m,aZ as M,H as b,P as $,aD as g,aq as B,aX as J,at as U,aB as X,a_ as Y,am as Z,ah as Q}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const W="_knapper_1r0lb_5",ee="_knapp_1r0lb_5",F={knapper:W,knapp:ee},w={navn:"",epost:"",kommune:"",tiltak:"",startdato:void 0,beskrivelse:"",bekreftet:!1},ne=["navn","epost","kommune","tiltak","startdato","beskrivelse","bekreftet"],i=a(t=>`soknad-${t}`,"fieldId"),te=[{value:"4601",label:"Bergen"},{value:"1508",label:"Ålesund"},{value:"5501",label:"Tromsø"},{value:"1804",label:"Bodø"}],re=[{value:"kai",label:"Kai eller brygge"},{value:"mudring",label:"Mudring"},{value:"kabel",label:"Kabel eller rør i sjø"}],I=a(()=>{const t=new Date;return t.setHours(0,0,0,0),t},"startOfToday"),se=a(t=>t===""||t===void 0||t===!1,"isEmpty"),f=a(t=>{const e={};return t.navn.trim()||(e.navn="Skriv inn navnet ditt"),t.epost.trim()?/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(t.epost.trim())||(e.epost="E-postadressen må ha med @ og et domene, for eksempel navn@firma.no"):e.epost="Skriv inn e-postadressen din",t.kommune||(e.kommune="Velg kommunen tiltaket skal gjøres i"),t.tiltak||(e.tiltak="Velg hvilken type tiltak du søker om"),t.startdato?t.startdato<I()&&(e.startdato="Startdatoen kan ikke være tilbake i tid"):e.startdato="Velg når arbeidet skal starte",t.beskrivelse.trim().length<20&&(e.beskrivelse="Beskrivelsen må ha minst 20 tegn"),t.bekreftet||(e.bekreftet="Bekreft at opplysningene er riktige før du sender"),e},"validate"),R=a((t,e,p)=>{const s={...t};return p?s[e]=p:delete s[e],s},"withError"),z=a(({visFeil:t=!1})=>{const[e,p]=u.useState(w),[s,h]=u.useState(()=>t?f(w):{}),[S,P]=u.useState(t),[x,K]=u.useState(!1),j=u.useRef(null),o=a(r=>d=>{const k={...e,[r]:d};p(k),s[r]&&h(q=>R(q,r,f(k)[r]))},"change"),l=a(r=>()=>{!S&&se(e[r])||h(d=>R(d,r,f(e)[r]))},"blur"),N=a(r=>{r.preventDefault();const d=f(e);if(P(!0),h(d),Object.keys(d).length>0){requestAnimationFrame(()=>{var k;return(k=j.current)==null?void 0:k.focus()});return}K(!0)},"handleSubmit"),E=S?ne.filter(r=>s[r]):[];return n.jsxs(n.Fragment,{children:[n.jsx("div",{role:"status",children:x&&n.jsx(m,{width:"form",children:n.jsxs(M,{"data-color":"success",title:"Søknaden er sendt",children:["Du får svar på e-post til ",e.epost,". Vanlig saksbehandlingstid er fire uker."]})})}),!x&&n.jsx("form",{onSubmit:N,noValidate:!0,children:n.jsxs(m,{width:"form",gap:8,children:[n.jsxs(m,{gap:2,children:[n.jsx(b,{level:1,"data-size":"lg",children:"Søknad om tiltak i sjø"}),n.jsx($,{children:"Alle feltene må fylles ut."})]}),E.length>0&&n.jsxs(g,{ref:j,children:[n.jsx(g.Heading,{children:"For å sende søknaden må du rette opp dette:"}),n.jsx(g.List,{children:E.map(r=>n.jsx(g.Item,{children:n.jsx(g.Link,{href:`#${i(r)}`,children:s[r]})},r))})]}),n.jsxs(m,{gap:5,children:[n.jsx(b,{level:2,"data-size":"sm",children:"Om deg"}),n.jsx(B,{id:i("navn"),label:"Fullt navn",autoComplete:"name",value:e.navn,onChange:o("navn"),onBlur:l("navn"),error:s.navn}),n.jsx(B,{id:i("epost"),label:"E-post",description:"Vi sender svaret på søknaden hit.",type:"email",autoComplete:"email",value:e.epost,onChange:o("epost"),onBlur:l("epost"),error:s.epost})]}),n.jsxs(m,{gap:5,children:[n.jsx(b,{level:2,"data-size":"sm",children:"Om tiltaket"}),n.jsx(J,{id:i("kommune"),label:"Kommune",placeholder:"Velg kommune",options:te,value:e.kommune,onChange:o("kommune"),onBlur:l("kommune"),error:s.kommune}),n.jsx(U,{id:i("tiltak"),label:"Type tiltak",options:re,value:e.tiltak,onChange:a(r=>o("tiltak")(String(r)),"onChange"),onBlur:l("tiltak"),error:s.tiltak}),n.jsx(X,{id:i("startdato"),label:"Planlagt oppstart",minDate:I(),value:e.startdato,onChange:o("startdato"),onBlur:l("startdato"),error:s.startdato}),n.jsx(Y,{id:i("beskrivelse"),label:"Beskrivelse av tiltaket",description:"Hva skal gjøres, og hvor lenge varer arbeidet?",maxLength:1e3,value:e.beskrivelse,onChange:o("beskrivelse"),onBlur:l("beskrivelse"),error:s.beskrivelse})]}),n.jsx(Z,{id:i("bekreftet"),label:"Jeg bekrefter at opplysningene er riktige",checked:e.bekreftet,onChange:a(r=>o("bekreftet")(r.target.checked),"onChange"),error:s.bekreftet}),n.jsx(m,{horizontal:"screen-sm",className:F.knapper,children:n.jsx(Q,{type:"submit",variant:"filled",className:F.knapp,children:"Send søknad"})})]})})]})},"Soknadsskjema");z.__docgenInfo={description:"",methods:[],displayName:"Soknadsskjema",props:{visFeil:{required:!1,tsType:{name:"boolean"},description:`Bare for demoen: vis skjemaet slik det ser ut etter en tom innsending, med feiloppsummering og
feil på feltene, så feiltilstanden kan vises på dokumentasjonssiden uten at noen trykker på knappen.`,defaultValue:{value:"false",computed:!1}}}};const ae=`# Søknadsskjema

Et skjema med gruppering, feil som vises når brukeren forlater et felt eller sender inn, og feiloppsummering øverst som tar fokus. Er skjemaet langt, del det i steg som i Stegskjema.

## Regler

Bygger på Designsystemets retningslinjer for [feilmeldinger](https://designsystemet.no/no/patterns/errors),
[påkrevde og valgfrie felt](https://designsystemet.no/no/patterns/required-and-optional-fields) og
[knapper](https://designsystemet.no/no/patterns/button-placement-and-order).

Reglene sier hvordan skjemaet skal oppføre seg. _Hvordan_ du validerer (egne funksjoner, react-hook-form, zod,
på serveren) bestemmer applikasjonen.

- **Feil vises når brukeren forlater feltet eller sender inn, aldri mens hen skriver.** «Må fylles ut»-feil
  vises først når brukeren prøver å sende inn; å tabbe seg gjennom et tomt felt er ikke en feil. En feil
  forsvinner i det øyeblikket den er rettet.
- **\`ErrorSummary\` øverst, under overskriften og «Alle feltene må fylles ut»**, med én lenke per feil i
  samme rekkefølge som feltene.
- **Fokus flyttes til oppsummeringen** når innsendingen stopper.
- **Send-knappen er aldri deaktivert**, og den er skjemaets eneste hovedhandling, til venstre. På liten skjerm
  fyller den hele bredden.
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

    {/* ErrorSummary her, under overskriften */}

    <Surface gap={5}>
      <Heading level={2} data-size="sm">
        Om deg
      </Heading>
      {/* feltene */}
    </Surface>

    <Surface horizontal="screen-sm" className={classes.knapper}>
      <Button type="submit" variant="filled" className={classes.knapp}>
        Send søknad
      </Button>
    </Surface>
  </Surface>
</form>;
\`\`\`

På liten skjerm fyller knappen hele bredden. \`Button\` har ingen breddeprop, og \`.ds-button\` har
\`width: fit-content\`, så det trengs litt CSS med samme brytepunkt som \`horizontal="screen-sm"\` (640px):

\`\`\`css
@media (width < 640px) {
  .knapper .knapp {
    width: 100%;
  }
}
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
`,{expect:y,userEvent:C,waitFor:ie,within:oe}=__STORYBOOK_MODULE_TEST__,pe={title:"Mønstre/Skjema/Søknadsskjema",component:z,tags:["autodocs"],argTypes:{visFeil:{table:{disable:!0}}},parameters:{layout:"padded",docs:{description:{component:ae.replace(/^# .*\n/,"")},examplesFirst:!0}}},v={},c={args:{visFeil:!0},play:a(async({canvasElement:t})=>{const e=oe(t);await C.click(e.getByRole("button",{name:"Send søknad"}));const s=(await e.findByText("For å sende søknaden må du rette opp dette:")).closest("[tabindex]");await ie(()=>y(s).toHaveFocus()),await y(e.getByRole("link",{name:"Skriv inn navnet ditt"})).toHaveAttribute("href","#soknad-navn"),await C.click(e.getByRole("link",{name:"Skriv inn navnet ditt"})),await y(e.getByLabelText("Fullt navn")).toHaveFocus()},"play")},ke=["Default","TomInnsending"];var H,T,_;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:"{}",...(_=(T=v.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};var L,A,V,D,O;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    visFeil: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Send søknad'
    }));
    const summary = await canvas.findByText('For å sende søknaden må du rette opp dette:');
    const summaryRoot = summary.closest('[tabindex]');
    // Oppsummeringen står der fra start, og fokus flyttes én frame etter innsendingen.
    await waitFor(() => expect(summaryRoot).toHaveFocus());
    await expect(canvas.getByRole('link', {
      name: 'Skriv inn navnet ditt'
    })).toHaveAttribute('href', '#soknad-navn');
    await userEvent.click(canvas.getByRole('link', {
      name: 'Skriv inn navnet ditt'
    }));
    await expect(canvas.getByLabelText('Fullt navn')).toHaveFocus();
  }
}`,...(V=(A=c.parameters)==null?void 0:A.docs)==null?void 0:V.source},description:{story:`Slik ser skjemaet ut etter en tom innsending: feiloppsummeringen under overskriften lenker til hvert
felt, og feltene viser feilen sin. Når brukeren sender inn, tar oppsummeringen også fokus.`,...(O=(D=c.parameters)==null?void 0:D.docs)==null?void 0:O.description}}};export{v as Default,c as TomInnsending,ke as __namedExportsOrder,pe as default};
