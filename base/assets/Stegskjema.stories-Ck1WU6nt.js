var ue=Object.defineProperty;var s=(n,t)=>ue(n,"name",{value:t,configurable:!0});import{r as f,j as a,d as v,aZ as ce,H as P,P as z,b8 as ke,aq as w,at as R,a_ as ve,bp as fe,aD as b,ah as K}from"./iframe-D43B1CCs.js";import"./preload-helper-WZGGo0DI.js";const ye={navn:"",epost:"",telefon:"",orgnr:"",tiltak:"",storrelse:"",gjelder:"",beskrivelse:""},m=[{label:"Søker",heading:"Om søkeren",fields:["navn","epost","telefon","orgnr"]},{label:"Tiltak",heading:"Om tiltaket",fields:["tiltak","storrelse","gjelder","beskrivelse"]},{label:"Se gjennom",heading:"Se gjennom og send inn",fields:[]}],H=m.length-1,u=s(n=>`steg-${n}`,"fieldId"),M=[{value:"farvannsskilt",label:"Farvannsskilt"},{value:"navigasjonsinnretning",label:"Navigasjonsinnretning"}],$=[{value:"LS0",label:"LS 0 (kanaler og trange farvann)"},{value:"LS1",label:"LS 1 (opptil 200 meter)"},{value:"MS",label:"MS (200 til 500 meter)"},{value:"SS",label:"SS (over 500 meter)"}],G=[{value:"nytt",label:"Ny"},{value:"endring",label:"Endring av eksisterende"},{value:"fjerning",label:"Fjerning"}],L=s((n,t)=>{var e;return((e=n.find(i=>i.value===t))==null?void 0:e.label)??""},"labelFor"),T=s((n,t)=>t!=="storrelse"||n.tiltak==="farvannsskilt","isVisible"),C=s(n=>{const t={};n.navn.trim()||(t.navn="Skriv inn navnet ditt"),n.epost.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.epost.trim())||(t.epost="E-postadressen må ha med @ og et domene, for eksempel navn@firma.no"):t.epost="Skriv inn e-postadressen din";const e=n.telefon.replace(/[\s-]/g,"").replace(/^(\+|00)47/,"");e?/^\d{8}$/.test(e)||(t.telefon="Telefonnummeret må ha åtte siffer"):t.telefon="Skriv inn telefonnummeret ditt";const i=n.orgnr.replace(/\s/g,"");return i&&!/^\d{9}$/.test(i)&&(t.orgnr="Organisasjonsnummeret må ha ni siffer"),n.tiltak||(t.tiltak="Velg hva du søker om"),T(n,"storrelse")&&!n.storrelse&&(t.storrelse="Velg størrelsen på farvannsskiltet"),n.gjelder||(t.gjelder="Velg hva søknaden gjelder"),n.beskrivelse.trim().length<20&&(t.beskrivelse="Beskrivelsen må ha minst 20 tegn"),t},"validate"),be=s((n,t)=>{const e=C(n);return Object.fromEntries(m[t].fields.filter(i=>e[i]).map(i=>[i,e[i]]))},"stepErrors"),N=s((n,t,e)=>{const i={...n};return e?i[t]=e:delete i[t],i},"withError"),ie=s(()=>{const[n,t]=f.useState(ye),[e,i]=f.useState(0),[d,F]=f.useState({}),[I,oe]=f.useState(new Set),[O,ge]=f.useState(!1),V=f.useRef(null),D=f.useRef(null),x=s(r=>{i(r),requestAnimationFrame(()=>{var o;return(o=D.current)==null?void 0:o.focus()})},"goTo"),c=s(r=>o=>{const p={...n,[r]:o};t(p);const j=C(p);F(y=>{let B=y[r]?N(y,r,j[r]):y;for(const pe of m[e].fields.filter(q=>B[q]&&!T(p,q)))B=N(B,pe,void 0);return B})},"change"),k=s(r=>()=>{!I.has(e)&&!n[r]||F(o=>N(o,r,C(n)[r]))},"blur"),me=s(r=>{r.preventDefault();const o=be(n,e);if(oe(p=>new Set(p).add(e)),F(p=>{const j={...p};for(const y of m[e].fields)delete j[y];return{...j,...o}}),Object.keys(o).length>0){requestAnimationFrame(()=>{var p;return(p=V.current)==null?void 0:p.focus()});return}if(e===H){ge(!0);return}x(e+1)},"handleNext"),A=I.has(e)?m[e].fields.filter(r=>d[r]):[],_=s(r=>({label:"Endre svar",ariaLabel:`Endre svar om ${m[r].label.toLowerCase()}`,onClick:s(()=>x(r),"onClick")}),"editButton"),de=[{title:m[0].label,editButton:_(0)},{label:"Fullt navn",value:n.navn},{label:"E-post",value:n.epost},{label:"Telefonnummer",value:n.telefon},{label:"Organisasjonsnummer",value:n.orgnr||"Ikke oppgitt"},{title:m[1].label,editButton:_(1)},{label:"Hva søker du om?",value:L(M,n.tiltak)},...T(n,"storrelse")?[{label:"Størrelse på farvannsskiltet",value:L($,n.storrelse)}]:[],{label:"Hva gjelder søknaden?",value:L(G,n.gjelder)},{label:"Virkning for sikkerhet og ferdsel",value:n.beskrivelse}];return a.jsxs(a.Fragment,{children:[a.jsx("div",{role:"status",children:O&&a.jsx(v,{width:"form",children:a.jsxs(ce,{"data-color":"success",title:"Søknaden er sendt",children:["Du får svar på e-post til ",n.epost,". Vanlig saksbehandlingstid er fire uker."]})})}),!O&&a.jsxs(v,{width:"form",gap:8,children:[a.jsxs(v,{gap:2,children:[a.jsx(P,{level:1,"data-size":"lg",children:"Søknad om farvannsskilt"}),a.jsx(z,{children:"Alle felt må fylles ut, utenom felt merket «Valgfritt»."})]}),a.jsx(ke,{step:e,steps:m.map((r,o)=>({label:r.label,onClick:o<e?()=>x(o):void 0}))}),a.jsx("form",{onSubmit:me,noValidate:!0,children:a.jsxs(v,{gap:8,children:[a.jsxs(v,{gap:1,children:[a.jsxs(z,{"data-size":"sm",children:["Steg ",e+1," av ",m.length]}),a.jsx(P,{level:2,"data-size":"md",ref:D,tabIndex:-1,children:m[e].heading})]}),e===0&&a.jsxs(v,{gap:5,children:[a.jsx(w,{id:u("navn"),label:"Fullt navn",autoComplete:"name",value:n.navn,onChange:c("navn"),onBlur:k("navn"),error:d.navn}),a.jsx(w,{id:u("epost"),label:"E-post",description:"Vi sender svaret på søknaden hit.",type:"email",autoComplete:"email",value:n.epost,onChange:c("epost"),onBlur:k("epost"),error:d.epost}),a.jsx(w,{id:u("telefon"),label:"Telefonnummer",type:"tel",autoComplete:"tel",value:n.telefon,onChange:c("telefon"),onBlur:k("telefon"),error:d.telefon}),a.jsx(w,{id:u("orgnr"),label:"Organisasjonsnummer",optional:!0,description:"Fyll ut hvis du søker på vegne av et foretak.",inputMode:"numeric",value:n.orgnr,onChange:c("orgnr"),onBlur:k("orgnr"),error:d.orgnr})]}),e===1&&a.jsxs(v,{gap:5,children:[a.jsx(R,{id:u("tiltak"),label:"Hva søker du om?",options:M,value:n.tiltak,onChange:s(r=>c("tiltak")(String(r)),"onChange"),onBlur:k("tiltak"),error:d.tiltak}),T(n,"storrelse")&&a.jsx(R,{id:u("storrelse"),label:"Størrelse på farvannsskiltet",options:$,value:n.storrelse,onChange:s(r=>c("storrelse")(String(r)),"onChange"),onBlur:k("storrelse"),error:d.storrelse}),a.jsx(R,{id:u("gjelder"),label:"Hva gjelder søknaden?",options:G,value:n.gjelder,onChange:s(r=>c("gjelder")(String(r)),"onChange"),onBlur:k("gjelder"),error:d.gjelder}),a.jsx(ve,{id:u("beskrivelse"),label:"Beskriv tiltakets virkning for sikkerhet og ferdsel på sjøen",maxLength:500,value:n.beskrivelse,onChange:c("beskrivelse"),onBlur:k("beskrivelse"),error:d.beskrivelse})]}),e===H&&a.jsx(fe,{rows:de}),A.length>0&&a.jsxs(b,{ref:V,children:[a.jsx(b.Heading,{children:"For å gå videre må du rette opp dette:"}),a.jsx(b.List,{children:A.map(r=>a.jsx(b.Item,{children:a.jsx(b.Link,{href:`#${u(r)}`,children:d[r]})},r))})]}),a.jsxs(v,{horizontal:"screen-sm",gap:4,align:"start",children:[a.jsx(K,{type:"submit",variant:"filled",children:e===H?"Send inn":"Neste steg"}),e>0&&a.jsx(K,{type:"button",variant:"outline",onClick:s(()=>x(e-1),"onClick"),children:"Forrige steg"})]})]})})]})]})},"Stegskjema");ie.__docgenInfo={description:"",methods:[],displayName:"Stegskjema"};const Se=`# Stegskjema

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
- **Valider steget på «Neste steg».** Bare feltene på steget valideres, og brukeren kommer ikke videre før de er
  rettet. «Må fylles ut»-feil vises først når brukeren har trykket «Neste steg» på det steget.
- **\`ErrorSummary\` rett over knappene**, som i Søknadsskjema, og den tar fokus. Lastes siden på nytt for hvert
  steg, flytt den til toppen.
- **Flytt fokus til overskriften på det nye steget** når brukeren går fram eller tilbake. Da leser skjermleseren
  hvor hen er, og siden ruller til toppen av steget.
- **Knapper** (se \`knapper.md\` i veiledningen): «Neste steg» (\`filled\`) først og «Forrige steg»
  (\`outline\`) etter. Første steg har ingen «Forrige steg». Siste steg har «Send inn» i stedet for «Neste steg».
  På liten skjerm står knappene under hverandre.
- **«Forrige steg» validerer ikke**, og ingenting brukeren har fylt ut, forsvinner.
- **Bare steg brukeren har vært gjennom, kan klikkes i \`Stepper\`.** Steg foran er ikke validert ennå.
- **Siste steg er «Se gjennom»**: \`Summary\` med én del per steg, med samme navn som i \`Stepper\`, og «Endre svar»
  som tar brukeren til steget. Valgfrie felt som står tomme, vises som «Ikke oppgitt».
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
  <Heading level={1} data-size="lg">
    Søknad om farvannsskilt
  </Heading>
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

      {/* feltene på steget */}

      {/* ErrorSummary her, rett over knappene */}

      <Surface horizontal="screen-sm" gap={4} align="start">
        <Button type="submit" variant="filled">
          {sisteSteg ? 'Send inn' : 'Neste steg'}
        </Button>
        {steg > 0 && (
          <Button type="button" variant="outline" onClick={() => gaaTil(steg - 1)}>
            Forrige steg
          </Button>
        )}
      </Surface>
    </Surface>
  </form>
</Surface>;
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
`,{expect:g,userEvent:l,within:le}=__STORYBOOK_MODULE_TEST__,Be={title:"Patterns/Forms/Stegskjema",component:ie,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:Se.replace(/^# .*\n/,"")}}}},E={},S={name:"Stopp på første steg",play:s(async({canvasElement:n})=>{const t=le(n);await l.click(t.getByRole("button",{name:"Neste steg"}));const e=await t.findByText("For å gå videre må du rette opp dette:");await g(e.closest("[tabindex]")).toHaveFocus(),await g(t.getByRole("link",{name:"Skriv inn navnet ditt"})).toHaveAttribute("href","#steg-navn"),await g(t.queryByRole("link",{name:/Organisasjonsnummeret/})).not.toBeInTheDocument(),await g(t.queryByRole("button",{name:"Forrige steg"})).not.toBeInTheDocument(),await l.click(t.getByRole("link",{name:"Skriv inn e-postadressen din"})),await g(t.getByLabelText(/E-post/)).toHaveFocus()},"play")},h={name:"Hele veien",play:s(async({canvasElement:n,step:t})=>{const e=le(n);await t("Søker",async()=>{await l.type(e.getByLabelText(/Fullt navn/),"Kari Nordmann"),await l.type(e.getByLabelText(/E-post/),"kari@example.no"),await l.type(e.getByLabelText(/Telefonnummer/),"+47 912 34 567"),await l.click(e.getByRole("button",{name:"Neste steg"})),await g(await e.findByRole("heading",{name:"Om tiltaket"})).toHaveFocus()}),await t("Tiltak, med oppfølgingsspørsmål",async()=>{await g(e.queryByText("Størrelse på farvannsskiltet")).not.toBeInTheDocument(),await l.click(e.getByRole("radio",{name:"Farvannsskilt"})),await l.click(await e.findByRole("radio",{name:"LS 1 (opptil 200 meter)"})),await l.click(e.getByRole("radio",{name:"Ny"})),await l.type(e.getByLabelText(/Beskriv tiltakets virkning/),"Skiltet markerer en ny bro over sundet."),await l.click(e.getByRole("button",{name:"Neste steg"}))}),await t("Se gjennom og endre et svar",async()=>{await g(await e.findByRole("heading",{name:"Se gjennom og send inn"})).toHaveFocus(),await g(e.getByText("Ikke oppgitt")).toBeInTheDocument(),await l.click(e.getByRole("button",{name:"Endre svar om søker"})),await g(await e.findByRole("heading",{name:"Om søkeren"})).toHaveFocus(),await g(e.getByLabelText(/Fullt navn/)).toHaveValue("Kari Nordmann"),await l.click(e.getByRole("button",{name:"Neste steg"})),await l.click(await e.findByRole("button",{name:"Neste steg"}))}),await t("Send inn",async()=>{await l.click(await e.findByRole("button",{name:"Send inn"})),await g(await e.findByText("Søknaden er sendt")).toBeInTheDocument()})},"play")},we=["Default","StoppPaForsteSteg","HeleVeien"];var U,Y,Z;E.parameters={...E.parameters,docs:{...(U=E.parameters)==null?void 0:U.docs,source:{originalSource:"{}",...(Z=(Y=E.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var J,Q,W,X,ee;S.parameters={...S.parameters,docs:{...(J=S.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Stopp på første steg',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Neste steg'
    }));
    const summary = await canvas.findByText('For å gå videre må du rette opp dette:');
    await expect(summary.closest('[tabindex]')).toHaveFocus();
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
}`,...(W=(Q=S.parameters)==null?void 0:Q.docs)==null?void 0:W.source},description:{story:"«Neste steg» med tomme felt: steget stopper, og feiloppsummeringen tar fokus og lenker til feltene.",...(ee=(X=S.parameters)==null?void 0:X.docs)==null?void 0:ee.description}}};var ne,te,ae,re,se;h.parameters={...h.parameters,docs:{...(ne=h.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(ae=(te=h.parameters)==null?void 0:te.docs)==null?void 0:ae.source},description:{story:"Hele veien: fyll ut, se gjennom, endre et svar og send inn.",...(se=(re=h.parameters)==null?void 0:re.docs)==null?void 0:se.description}}};export{E as Default,h as HeleVeien,S as StoppPaForsteSteg,we as __namedExportsOrder,Be as default};
