var je=Object.defineProperty;var s=(a,n)=>je(a,"name",{value:n,configurable:!0});import{r as y,j as t,d as u,aZ as we,H as $,P as U,b8 as Ee,aD as h,aq as T,at as I,a_ as Fe,bp as Te,ah as C}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const Re="_knapper_jr0mk_5",Ne="_knapp_jr0mk_5",R={knapper:Re,knapp:Ne},Y={navn:"",epost:"",telefon:"",orgnr:"",tiltak:"",storrelse:"",gjelder:"",beskrivelse:""},g=[{label:"Søker",heading:"Om søkeren",fields:["navn","epost","telefon","orgnr"]},{label:"Tiltak",heading:"Om tiltaket",fields:["tiltak","storrelse","gjelder","beskrivelse"]},{label:"Se gjennom",heading:"Se gjennom og send inn",fields:[]}],x=g.length-1,k=s(a=>`steg-${a}`,"fieldId"),Z=[{value:"farvannsskilt",label:"Farvannsskilt"},{value:"navigasjonsinnretning",label:"Navigasjonsinnretning"}],J=[{value:"LS0",label:"LS 0 (kanaler og trange farvann)"},{value:"LS1",label:"LS 1 (opptil 200 meter)"},{value:"MS",label:"MS (200 til 500 meter)"},{value:"SS",label:"SS (over 500 meter)"}],Q=[{value:"nytt",label:"Ny"},{value:"endring",label:"Endring av eksisterende"},{value:"fjerning",label:"Fjerning"}],V=s((a,n)=>{var e;return((e=a.find(m=>m.value===n))==null?void 0:e.label)??""},"labelFor"),H=s((a,n)=>n!=="storrelse"||a.tiltak==="farvannsskilt","isVisible"),D=s(a=>{const n={};a.navn.trim()||(n.navn="Skriv inn navnet ditt"),a.epost.trim()?/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(a.epost.trim())||(n.epost="E-postadressen må ha med @ og et domene, for eksempel navn@firma.no"):n.epost="Skriv inn e-postadressen din";const e=a.telefon.replace(/[\s-]/g,"").replace(/^(\+|00)47/,"");e?/^\d{8}$/.test(e)||(n.telefon="Telefonnummeret må ha åtte siffer"):n.telefon="Skriv inn telefonnummeret ditt";const m=a.orgnr.replace(/\s/g,"");return m&&!/^\d{9}$/.test(m)&&(n.orgnr="Organisasjonsnummeret må ha ni siffer"),a.tiltak||(n.tiltak="Velg hva du søker om"),H(a,"storrelse")&&!a.storrelse&&(n.storrelse="Velg størrelsen på farvannsskiltet"),a.gjelder||(n.gjelder="Velg hva søknaden gjelder"),a.beskrivelse.trim().length<20&&(n.beskrivelse="Beskrivelsen må ha minst 20 tegn"),n},"validate"),W=s((a,n)=>{const e=D(a);return Object.fromEntries(g[n].fields.filter(m=>e[m]).map(m=>[m,e[m]]))},"stepErrors"),O=s((a,n,e)=>{const m={...a};return e?m[n]=e:delete m[n],m},"withError"),He={navn:"Kari Nordmann",epost:"kari@example.no",telefon:"+47 912 34 567",orgnr:"",tiltak:"farvannsskilt",storrelse:"LS1",gjelder:"nytt",beskrivelse:"Skiltet markerer en ny bro over sundet."},fe=s(({visFeil:a=!1,visGjennomgang:n=!1})=>{const[e,m]=y.useState(n?He:Y),[i,ye]=y.useState(n?x:0),[p,L]=y.useState(()=>a?W(Y,0):{}),[_,Se]=y.useState(()=>n?new Set(g.map((r,d)=>d).slice(0,x)):new Set(a?[0]:[])),[q,be]=y.useState(!1),P=y.useRef(null),K=y.useRef(null),S=s(r=>{ye(r),requestAnimationFrame(()=>{var d;return(d=K.current)==null?void 0:d.focus()})},"goTo"),v=s(r=>d=>{const c={...e,[r]:d};m(c);const E=D(c);L(b=>{let F=b[r]?O(b,r,E[r]):b;for(const Be of g[i].fields.filter(M=>F[M]&&!H(c,M)))F=O(F,Be,void 0);return F})},"change"),f=s(r=>()=>{!_.has(i)&&!e[r]||L(d=>O(d,r,D(e)[r]))},"blur"),he=s(r=>{r.preventDefault();const d=W(e,i);if(Se(c=>new Set(c).add(i)),L(c=>{const E={...c};for(const b of g[i].fields)delete E[b];return{...E,...d}}),Object.keys(d).length>0){requestAnimationFrame(()=>{var c;return(c=P.current)==null?void 0:c.focus()});return}if(i===x){be(!0);return}S(i+1)},"handleNext"),z=_.has(i)?g[i].fields.filter(r=>p[r]):[],G=s(r=>({label:"Endre svar",ariaLabel:`Endre svar om ${g[r].label.toLowerCase()}`,onClick:s(()=>S(r),"onClick")}),"editButton"),xe=[{title:g[0].label,editButton:G(0)},{label:"Fullt navn",value:e.navn},{label:"E-post",value:e.epost},{label:"Telefonnummer",value:e.telefon},{label:"Organisasjonsnummer",value:e.orgnr||"Ikke oppgitt"},{title:g[1].label,editButton:G(1)},{label:"Hva søker du om?",value:V(Z,e.tiltak)},...H(e,"storrelse")?[{label:"Størrelse på farvannsskiltet",value:V(J,e.storrelse)}]:[],{label:"Hva gjelder søknaden?",value:V(Q,e.gjelder)},{label:"Virkning for sikkerhet og ferdsel",value:e.beskrivelse}];return t.jsxs(t.Fragment,{children:[t.jsx("div",{role:"status",children:q&&t.jsx(u,{width:"form",children:t.jsxs(we,{"data-color":"success",title:"Søknaden er sendt",children:["Du får svar på e-post til ",e.epost,". Vanlig saksbehandlingstid er fire uker."]})})}),!q&&t.jsxs(u,{width:"form",gap:8,children:[t.jsxs(u,{gap:2,children:[t.jsx($,{level:1,"data-size":"lg",children:"Søknad om farvannsskilt"}),t.jsx(U,{children:"Alle felt må fylles ut, utenom felt merket «Valgfritt»."})]}),t.jsx(Ee,{step:i,steps:g.map((r,d)=>({label:r.label,onClick:d<i?()=>S(d):void 0}))}),t.jsx("form",{onSubmit:he,noValidate:!0,children:t.jsxs(u,{gap:8,children:[t.jsxs(u,{gap:1,children:[t.jsxs(U,{"data-size":"sm",children:["Steg ",i+1," av ",g.length]}),t.jsx($,{level:2,"data-size":"md",ref:K,tabIndex:-1,children:g[i].heading})]}),z.length>0&&t.jsxs(h,{ref:P,children:[t.jsx(h.Heading,{children:"For å gå videre må du rette opp dette:"}),t.jsx(h.List,{children:z.map(r=>t.jsx(h.Item,{children:t.jsx(h.Link,{href:`#${k(r)}`,children:p[r]})},r))})]}),i===0&&t.jsxs(u,{gap:5,children:[t.jsx(T,{id:k("navn"),label:"Fullt navn",autoComplete:"name",value:e.navn,onChange:v("navn"),onBlur:f("navn"),error:p.navn}),t.jsx(T,{id:k("epost"),label:"E-post",description:"Vi sender svaret på søknaden hit.",type:"email",autoComplete:"email",value:e.epost,onChange:v("epost"),onBlur:f("epost"),error:p.epost}),t.jsx(T,{id:k("telefon"),label:"Telefonnummer",type:"tel",autoComplete:"tel",value:e.telefon,onChange:v("telefon"),onBlur:f("telefon"),error:p.telefon}),t.jsx(T,{id:k("orgnr"),label:"Organisasjonsnummer",optional:!0,description:"Fyll ut hvis du søker på vegne av et foretak.",inputMode:"numeric",value:e.orgnr,onChange:v("orgnr"),onBlur:f("orgnr"),error:p.orgnr})]}),i===1&&t.jsxs(u,{gap:5,children:[t.jsx(I,{id:k("tiltak"),label:"Hva søker du om?",options:Z,value:e.tiltak,onChange:s(r=>v("tiltak")(String(r)),"onChange"),onBlur:f("tiltak"),error:p.tiltak}),H(e,"storrelse")&&t.jsx(I,{id:k("storrelse"),label:"Størrelse på farvannsskiltet",options:J,value:e.storrelse,onChange:s(r=>v("storrelse")(String(r)),"onChange"),onBlur:f("storrelse"),error:p.storrelse}),t.jsx(I,{id:k("gjelder"),label:"Hva gjelder søknaden?",options:Q,value:e.gjelder,onChange:s(r=>v("gjelder")(String(r)),"onChange"),onBlur:f("gjelder"),error:p.gjelder}),t.jsx(Fe,{id:k("beskrivelse"),label:"Beskriv tiltakets virkning for sikkerhet og ferdsel på sjøen",maxLength:500,value:e.beskrivelse,onChange:v("beskrivelse"),onBlur:f("beskrivelse"),error:p.beskrivelse})]}),i===x&&t.jsx(Te,{rows:xe}),t.jsxs(u,{horizontal:"screen-sm",gap:4,className:R.knapper,children:[i>0&&t.jsx(u,{show:"screen-sm",children:t.jsx(C,{type:"button",variant:"outline",onClick:s(()=>S(i-1),"onClick"),className:R.knapp,children:"Forrige steg"})}),t.jsx(C,{type:"submit",variant:"filled",className:R.knapp,children:i===x?"Send inn":"Neste steg"}),i>0&&t.jsx(u,{hide:"screen-sm",children:t.jsx(C,{type:"button",variant:"outline",onClick:s(()=>S(i-1),"onClick"),className:R.knapp,children:"Forrige steg"})})]})]})})]})]})},"Stegskjema");fe.__docgenInfo={description:"",methods:[],displayName:"Stegskjema",props:{visFeil:{required:!1,tsType:{name:"boolean"},description:`Bare for demoen: vis første steg slik det ser ut etter «Neste steg» med tomme felt, med
feiloppsummering og feil på feltene.`,defaultValue:{value:"false",computed:!1}},visGjennomgang:{required:!1,tsType:{name:"boolean"},description:"Bare for demoen: start på gjennomgangen, med svarene fylt ut.",defaultValue:{value:"false",computed:!1}}}};const Le=`# Stegskjema

Et skjema delt i steg med \`Stepper\`, der hvert steg valideres når brukeren trykker «Neste steg», og siste steg
er en oppsummering med \`Summary\` der brukeren kan gå tilbake og endre svar før hen sender inn.

## Når du bruker mønsteret

Når skjemaet er så langt at brukeren mister oversikten på én side, når spørsmålene bygger på tidligere svar,
eller når brukeren bør gjøre én ting om gangen. Er skjemaet kort nok til én side, bruk
mønsteret Søknadsskjema og del det i grupper med overskrift i stedet.

Reglene for felt, feilmeldinger og feiloppsummering er de samme som i Søknadsskjema og
\`skjema.md\` i veiledningen. Her står bare det som kommer i tillegg når skjemaet har steg. Hvordan du
validerer og holder på verdiene mellom stegene, bestemmer applikasjonen.

## Regler

- **Ett steg, én ting.** Spørsmålene på samme steg hører sammen. \`Stepper\` viser hvor brukeren er, med korte
  navn på stegene, og over overskriften står «Steg 2 av 3».
- **Bare steg brukeren har vært gjennom, kan klikkes i \`Stepper\`.** Steg foran er ikke validert ennå.
- **Valider steget på «Neste steg».** Bare feltene på steget valideres, og brukeren kommer ikke videre før de er
  rettet. «Må fylles ut»-feil vises først når brukeren har trykket «Neste steg» på det steget.
- **\`ErrorSummary\` øverst på steget, under overskriften**, som i Søknadsskjema, og den tar fokus.
- **Flytt fokus til overskriften på det nye steget** når brukeren går fram eller tilbake. Da leser skjermleseren
  hvor hen er, og siden ruller til toppen av steget.
- **Knapper** (se \`knapper.md\` i veiledningen): gruppen står til venstre, med «Forrige steg» (\`outline\`) til
  venstre og «Neste steg» (\`filled\`) til høyre. På liten skjerm står knappene under hverandre og fyller hele
  bredden, med «Neste steg» øverst. Rekkefølgen i koden er den samme som på skjermen, så tabulatorrekkefølgen
  følger det brukeren ser. Første steg har ingen «Forrige steg». Siste steg har «Send inn» i stedet for «Neste
  steg».
- **«Forrige steg» validerer ikke**, og ingenting brukeren har fylt ut, forsvinner.
- **Siste steg er «Se gjennom»**: \`Summary\` med én del per steg, med samme navn som i \`Stepper\`, og «Endre svar»
  som tar brukeren til steget. Valgfrie felt som står tomme, vises som «Ikke oppgitt».
- **«Send inn» validerer ikke på nytt i skjemaet.** Brukeren kommer bare til siste steg gjennom stegene før, så
  alt er validert der. Valider likevel på serveren.
- **Oppfølgingsspørsmål** står rett etter valget som viser dem. Et skjult felt valideres ikke, vises ikke i
  oppsummeringen og sendes ikke inn.
- **Valgfrie felt:** merk bare de valgfrie, med \`optional\`, og skriv én gang under skjemaets tittel at alle
  andre felt må fylles ut (se \`skjema.md\` i veiledningen).

## Slik settes det sammen

### Skjelett

Hvert steg er sin egen \`<form>\`, og «Neste steg» eller «Send inn» er submit-knappen, så Enter i et felt gjør
det samme. \`step\` i \`Stepper\` teller fra 0.

\`\`\`tsx
import { Button, Heading, Paragraph, Stepper, Surface } from '@kystverket/styrbord';

<Surface width="form" gap={8}>
  <Surface gap={2}>
    <Heading level={1} data-size="lg">
      Søknad om farvannsskilt
    </Heading>
    <Paragraph>Alle felt må fylles ut, utenom felt merket «Valgfritt».</Paragraph>
  </Surface>
  <Stepper step={steg} steps={stegListe} />

  <form onSubmit={nesteSteg} noValidate>
    <Surface gap={8}>
      <Surface gap={1}>
        <Paragraph data-size="sm">
          Steg {steg + 1} av {antallSteg}
        </Paragraph>
        <Heading level={2} data-size="md" ref={overskriftRef} tabIndex={-1}>
          Om søkeren
        </Heading>
      </Surface>

      {/* ErrorSummary her, under overskriften på steget */}

      {/* feltene på steget */}

      {/* knappene, se «Knappene» under */}
    </Surface>
  </form>
</Surface>;
\`\`\`

### Knappene

På stor skjerm står «Forrige steg» til venstre for «Neste steg», på liten skjerm under. For at rekkefølgen i koden
skal være den samme som på skjermen, står «Forrige steg» to ganger. \`show\` og \`hide\` på \`Surface\` skjuler den ene
med \`display: none\`, så den heller ikke finnes for skjermlesere eller tabulator. Bruker du ikke \`Surface\`, gjør det
samme med en media query.

På liten skjerm fyller knappene hele bredden. \`Button\` har ingen breddeprop, og \`.ds-button\` har
\`width: fit-content\`, så det trengs litt CSS med samme brytepunkt som \`horizontal="screen-sm"\` (640px).

\`\`\`tsx
const forrige = (
  <Button type="button" variant="outline" onClick={() => gaaTil(steg - 1)} className={classes.knapp}>
    Forrige steg
  </Button>
);

<Surface horizontal="screen-sm" gap={4} className={classes.knapper}>
  {steg > 0 && <Surface show="screen-sm">{forrige}</Surface>}
  <Button type="submit" variant="filled" className={classes.knapp}>
    {sisteSteg ? 'Send inn' : 'Neste steg'}
  </Button>
  {steg > 0 && <Surface hide="screen-sm">{forrige}</Surface>}
</Surface>;
\`\`\`

\`\`\`css
@media (width < 640px) {
  .knapper .knapp {
    width: 100%;
  }
}
\`\`\`

### Bytte steg

\`tabIndex={-1}\` lar overskriften få fokus fra koden uten å bli et tabulatorstopp. Vent én frame, så den nye
overskriften er rendret.

\`\`\`tsx
const overskriftRef = useRef<HTMLHeadingElement>(null);

const gaaTil = (nyttSteg: number) => {
  setSteg(nyttSteg);
  requestAnimationFrame(() => overskriftRef.current?.focus());
};
\`\`\`

### Stepper

Gi \`onClick\` bare til stegene før det brukeren står på. Steg uten \`onClick\` er ikke knapper.

\`\`\`tsx
<Stepper
  step={steg}
  steps={[
    { label: 'Søker', onClick: steg > 0 ? () => gaaTil(0) : undefined },
    { label: 'Tiltak', onClick: steg > 1 ? () => gaaTil(1) : undefined },
    { label: 'Se gjennom' },
  ]}
/>
\`\`\`

### Se gjennom

En rad med \`title\` og \`editButton\` starter en ny del. \`ariaLabel\` sier hvilket steg knappen gjelder, siden
alle heter «Endre svar».

\`\`\`tsx
import { Summary } from '@kystverket/styrbord';

<Summary
  rows={[
    {
      title: 'Søker',
      editButton: { label: 'Endre svar', ariaLabel: 'Endre svar om søker', onClick: () => gaaTil(0) },
    },
    { label: 'Fullt navn', value: navn },
    { label: 'Organisasjonsnummer', value: orgnr || 'Ikke oppgitt' },
    {
      title: 'Tiltak',
      editButton: { label: 'Endre svar', ariaLabel: 'Endre svar om tiltak', onClick: () => gaaTil(1) },
    },
    { label: 'Hva søker du om?', value: tiltak },
  ]}
/>;
\`\`\`

Feiloppsummering, felt og kvittering settes sammen som i mønsteret Søknadsskjema.

## Komponenter

\`Stepper\`, \`Summary\`, \`TextInput\`, \`BorderedRadioGroup\`, \`TextArea\`, \`ErrorSummary\`, \`Button\`, \`Alert\`,
\`Surface\`, \`Heading\`, \`Paragraph\`.

## Kjente begrensninger

- \`Stepper\` sier ikke til skjermlesere hvilket steg som er det gjeldende. Derfor står «Steg 2 av 3» som tekst
  over overskriften.
- Overskriftene i \`Summary\` har ikke et nivå du kan sette. De blir \`h2\`, på samme nivå som overskriften på
  steget.
- \`BorderedRadioGroup\` legger \`id\` på gruppen, ikke på en radioknapp. Lenken i feiloppsummeringen ruller
  derfor til gruppen, men flytter ikke fokus inn i den.
`,{expect:o,userEvent:l,waitFor:Ie,within:A}=__STORYBOOK_MODULE_TEST__,De={title:"Mønstre/Skjema/Stegskjema",component:fe,tags:["autodocs"],argTypes:{visFeil:{table:{disable:!0}},visGjennomgang:{table:{disable:!0}}},parameters:{layout:"padded",docs:{description:{component:Le.replace(/^# .*\n/,"")},examplesFirst:!0}}},N={},B={name:"Stopp på første steg",args:{visFeil:!0},play:s(async({canvasElement:a})=>{const n=A(a);await l.click(n.getByRole("button",{name:"Neste steg"}));const e=await n.findByText("For å gå videre må du rette opp dette:");await Ie(()=>o(e.closest("[tabindex]")).toHaveFocus()),await o(n.getByRole("link",{name:"Skriv inn navnet ditt"})).toHaveAttribute("href","#steg-navn"),await o(n.queryByRole("link",{name:/Organisasjonsnummeret/})).not.toBeInTheDocument(),await o(n.queryByRole("button",{name:"Forrige steg"})).not.toBeInTheDocument(),await l.click(n.getByRole("link",{name:"Skriv inn e-postadressen din"})),await o(n.getByLabelText(/E-post/)).toHaveFocus()},"play")},j={name:"Se gjennom og send inn",args:{visGjennomgang:!0},play:s(async({canvasElement:a})=>{const n=A(a);await o(n.getByText("Ikke oppgitt")).toBeInTheDocument(),await l.click(n.getByRole("button",{name:"Endre svar om tiltak"})),await o(await n.findByRole("heading",{name:"Om tiltaket"})).toHaveFocus(),await o(n.getByRole("radio",{name:"LS 1 (opptil 200 meter)"})).toBeChecked(),await l.click(n.getByRole("button",{name:"Neste steg"})),await l.click(await n.findByRole("button",{name:"Send inn"})),await o(await n.findByText("Søknaden er sendt")).toBeInTheDocument()},"play")},w={name:"Hele veien",play:s(async({canvasElement:a,step:n})=>{const e=A(a);await n("Søker",async()=>{await l.type(e.getByLabelText(/Fullt navn/),"Kari Nordmann"),await l.type(e.getByLabelText(/E-post/),"kari@example.no"),await l.type(e.getByLabelText(/Telefonnummer/),"+47 912 34 567"),await l.click(e.getByRole("button",{name:"Neste steg"})),await o(await e.findByRole("heading",{name:"Om tiltaket"})).toHaveFocus()}),await n("Tiltak, med oppfølgingsspørsmål",async()=>{await o(e.queryByText("Størrelse på farvannsskiltet")).not.toBeInTheDocument(),await l.click(e.getByRole("radio",{name:"Farvannsskilt"})),await l.click(await e.findByRole("radio",{name:"LS 1 (opptil 200 meter)"})),await l.click(e.getByRole("radio",{name:"Ny"})),await l.type(e.getByLabelText(/Beskriv tiltakets virkning/),"Skiltet markerer en ny bro over sundet."),await l.click(e.getByRole("button",{name:"Neste steg"}))}),await n("Se gjennom og endre et svar",async()=>{await o(await e.findByRole("heading",{name:"Se gjennom og send inn"})).toHaveFocus(),await o(e.getByText("Ikke oppgitt")).toBeInTheDocument(),await l.click(e.getByRole("button",{name:"Endre svar om søker"})),await o(await e.findByRole("heading",{name:"Om søkeren"})).toHaveFocus(),await o(e.getByLabelText(/Fullt navn/)).toHaveValue("Kari Nordmann"),await l.click(e.getByRole("button",{name:"Neste steg"})),await l.click(await e.findByRole("button",{name:"Neste steg"}))}),await n("Send inn",async()=>{await l.click(await e.findByRole("button",{name:"Send inn"})),await o(await e.findByText("Søknaden er sendt")).toBeInTheDocument()})},"play")},Ae=["Default","StoppPaForsteSteg","SeGjennom","HeleVeien"];var X,ee,ne;N.parameters={...N.parameters,docs:{...(X=N.parameters)==null?void 0:X.docs,source:{originalSource:"{}",...(ne=(ee=N.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};var te,ae,re,se,ie;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'Stopp på første steg',
  args: {
    visFeil: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Neste steg'
    }));
    const summary = await canvas.findByText('For å gå videre må du rette opp dette:');
    // Oppsummeringen står der fra start, og fokus flyttes én frame etter innsendingen.
    await waitFor(() => expect(summary.closest('[tabindex]')).toHaveFocus());
    await expect(canvas.getByRole('link', {
      name: 'Skriv inn navnet ditt'
    })).toHaveAttribute('href', '#steg-navn');
    // Valgfritt felt som står tomt, er ingen feil.
    await expect(canvas.queryByRole('link', {
      name: /Organisasjonsnummeret/
    })).not.toBeInTheDocument();
    await expect(canvas.queryByRole('button', {
      name: 'Forrige steg'
    })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('link', {
      name: 'Skriv inn e-postadressen din'
    }));
    await expect(canvas.getByLabelText(/E-post/)).toHaveFocus();
  }
}`,...(re=(ae=B.parameters)==null?void 0:ae.docs)==null?void 0:re.source},description:{story:`Slik ser første steg ut etter «Neste steg» med tomme felt: steget stopper, og feiloppsummeringen under
overskriften lenker til feltene. Det valgfrie organisasjonsnummeret gir ingen feil.`,...(ie=(se=B.parameters)==null?void 0:se.docs)==null?void 0:ie.description}}};var le,oe,me,de,ge;j.parameters={...j.parameters,docs:{...(le=j.parameters)==null?void 0:le.docs,source:{originalSource:`{
  name: 'Se gjennom og send inn',
  args: {
    visGjennomgang: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Ikke oppgitt')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Endre svar om tiltak'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Om tiltaket'
    })).toHaveFocus();
    await expect(canvas.getByRole('radio', {
      name: 'LS 1 (opptil 200 meter)'
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Neste steg'
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Send inn'
    }));
    await expect(await canvas.findByText('Søknaden er sendt')).toBeInTheDocument();
  }
}`,...(me=(oe=j.parameters)==null?void 0:oe.docs)==null?void 0:me.source},description:{story:"Siste steg: svarene samlet i `Summary`, én del per steg med «Endre svar», og «Ikke oppgitt» for et\nvalgfritt felt som står tomt. «Forrige steg» til venstre og «Send inn» til høyre.",...(ge=(de=j.parameters)==null?void 0:de.docs)==null?void 0:ge.description}}};var pe,ce,ue,ke,ve;w.parameters={...w.parameters,docs:{...(pe=w.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  name: 'Hele veien',
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('Søker', async () => {
      await userEvent.type(canvas.getByLabelText(/Fullt navn/), 'Kari Nordmann');
      await userEvent.type(canvas.getByLabelText(/E-post/), 'kari@example.no');
      await userEvent.type(canvas.getByLabelText(/Telefonnummer/), '+47 912 34 567');
      await userEvent.click(canvas.getByRole('button', {
        name: 'Neste steg'
      }));
      await expect(await canvas.findByRole('heading', {
        name: 'Om tiltaket'
      })).toHaveFocus();
    });
    await step('Tiltak, med oppfølgingsspørsmål', async () => {
      await expect(canvas.queryByText('Størrelse på farvannsskiltet')).not.toBeInTheDocument();
      await userEvent.click(canvas.getByRole('radio', {
        name: 'Farvannsskilt'
      }));
      await userEvent.click(await canvas.findByRole('radio', {
        name: 'LS 1 (opptil 200 meter)'
      }));
      await userEvent.click(canvas.getByRole('radio', {
        name: 'Ny'
      }));
      await userEvent.type(canvas.getByLabelText(/Beskriv tiltakets virkning/), 'Skiltet markerer en ny bro over sundet.');
      await userEvent.click(canvas.getByRole('button', {
        name: 'Neste steg'
      }));
    });
    await step('Se gjennom og endre et svar', async () => {
      await expect(await canvas.findByRole('heading', {
        name: 'Se gjennom og send inn'
      })).toHaveFocus();
      await expect(canvas.getByText('Ikke oppgitt')).toBeInTheDocument();
      await userEvent.click(canvas.getByRole('button', {
        name: 'Endre svar om søker'
      }));
      await expect(await canvas.findByRole('heading', {
        name: 'Om søkeren'
      })).toHaveFocus();
      await expect(canvas.getByLabelText(/Fullt navn/)).toHaveValue('Kari Nordmann');
      await userEvent.click(canvas.getByRole('button', {
        name: 'Neste steg'
      }));
      await userEvent.click(await canvas.findByRole('button', {
        name: 'Neste steg'
      }));
    });
    await step('Send inn', async () => {
      await userEvent.click(await canvas.findByRole('button', {
        name: 'Send inn'
      }));
      await expect(await canvas.findByText('Søknaden er sendt')).toBeInTheDocument();
    });
  }
}`,...(ue=(ce=w.parameters)==null?void 0:ce.docs)==null?void 0:ue.source},description:{story:`Hele flyten: fyll ut, se gjennom, endre et svar og send inn. Her vises bare starten. Trykk «Åpne i canvas»
for å se flyten spilles av, eller kjør testen i Interactions-panelet der.`,...(ve=(ke=w.parameters)==null?void 0:ke.docs)==null?void 0:ve.description}}};export{N as Default,w as HeleVeien,j as SeGjennom,B as StoppPaForsteSteg,Ae as __namedExportsOrder,De as default};
