var Ie=Object.defineProperty;var a=(t,n)=>Ie(t,"name",{value:n,configurable:!0});import{j as e,r as i,d as g,aq as R,ah as O,aZ as Ee,aD as j,ax as Fe,P as Be,as as M,H as Pe}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const Le="_side_1gheu_3",De="_kort_1gheu_9",Ce="_knapp_1gheu_16",_e="_hjelp_1gheu_21",b={side:Le,kort:De,knapp:Ce,hjelp:_e},L=a(t=>{if(!t.trim())return"Skriv inn e-postadressen din";if(!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(t.trim()))return"E-postadressen må ha med @ og et domene, for eksempel navn@firma.no"},"epostFeil"),p=a(t=>`innlogging-${t}`,"fieldId"),je="kari@example.no",$="Koden stemmer ikke. Sjekk at du har skrevet den riktig, eller be om en ny kode.",we=a(({ingress:t,children:n})=>e.jsx(g,{align:"center",grow:!0,className:b.side,px:4,py:18,children:e.jsxs(g,{className:b.kort,"data-color":"neutral","data-color-variant":"default","border-style":"solid",radius:"lg",px:10,py:10,gap:6,children:[e.jsxs(g,{gap:2,children:[e.jsx(Pe,{level:1,"data-size":"md",children:"Logg inn"}),e.jsx(Be,{"data-color-variant":"subtle",children:t})]}),n]})}),"Kort"),Se=a(()=>e.jsx(Ee,{"data-color":"success",title:"Du er logget inn",children:"I en ekte løsning sendes brukeren videre dit hen skulle."}),"Innlogget"),He=a(({godkjenn:t,visFeil:n})=>{const s=n==="avvist",[u,k]=i.useState(s?je:""),[v,E]=i.useState(s?"123456":""),[c,D]=i.useState(s?"kode":"epost"),[h,l]=i.useState(()=>n==="tom"?{epost:L("")}:s?{kode:$}:{}),[N,C]=i.useState(n!==void 0),[B,_]=i.useState(!1),H=i.useRef(!0);i.useEffect(()=>{var o;if(H.current){H.current=!1;return}(o=document.getElementById(p(c)))==null||o.focus()},[c]);const K=a(o=>{var m,f,y;if(o.preventDefault(),c==="epost"){const q=L(u);if(C(!0),l({epost:q}),q)return(m=document.getElementById(p("epost")))==null?void 0:m.focus();D("kode");return}if(!v.trim())return l({kode:"Skriv inn engangskoden fra e-posten"}),(f=document.getElementById(p("kode")))==null?void 0:f.focus();if(!t(u,v))return l({kode:$}),(y=document.getElementById(p("kode")))==null?void 0:y.focus();_(!0)},"handleSubmit"),r=a(()=>{D("epost"),E(""),l({})},"byttEpost");return e.jsxs(e.Fragment,{children:[e.jsx("div",{role:"status",children:B&&e.jsx(Se,{})}),!B&&e.jsx(we,{ingress:"Vi sender en engangskode til e-postadressen din.",children:e.jsx("form",{onSubmit:K,noValidate:!0,children:e.jsxs(g,{gap:8,children:[e.jsxs(g,{gap:5,children:[e.jsx(R,{id:p("epost"),label:"E-postadresse",type:"email",autoComplete:"email",readOnly:c==="kode",value:u,onChange:a(o=>{k(o),h.epost&&l({epost:L(o)})},"onChange"),onBlur:a(()=>{(N||u)&&l({epost:L(u)})},"onBlur"),error:h.epost}),c==="kode"&&e.jsx(R,{id:p("kode"),label:"Engangskode",description:`Vi har sendt en engangskode til ${u}.`,inputMode:"numeric",autoComplete:"one-time-code",value:v,onChange:a(o=>{E(o),l({})},"onChange"),error:h.kode})]}),e.jsxs(g,{gap:2,children:[e.jsx(O,{type:"submit",variant:"filled","data-color":"primary",size:"lg",className:b.knapp,children:c==="epost"?"Send engangskode":"Logg inn"}),c==="kode"&&e.jsx(O,{type:"button",variant:"ghost","data-color":"primary",onClick:r,className:b.knapp,children:"Bruk en annen e-postadresse"})]})]})})})]})},"MedEngangskode"),z=["epost","passord"],V=a(t=>({epost:L(t.epost),passord:t.passord?void 0:"Skriv inn passordet ditt"}),"validerPassord"),Ke=a(({godkjenn:t,visFeil:n})=>{const[s,u]=i.useState(n==="avvist"?{epost:je,passord:"feil-passord"}:{epost:"",passord:""}),[k,v]=i.useState(()=>n==="tom"?V({epost:"",passord:""}):{}),[E,c]=i.useState(n!==void 0),[D,h]=i.useState(n==="avvist"),[l,N]=i.useState(!1),C=i.useRef(null),B=a(r=>o=>{const m={...s,[r]:o};u(m),h(!1),k[r]&&v(f=>({...f,[r]:V(m)[r]}))},"endre"),_=a(r=>()=>{!E&&!s[r]||v(o=>({...o,[r]:V(s)[r]}))},"blur"),H=a(r=>{var f;r.preventDefault();const o=V(s);c(!0),v(o);const m=z.filter(y=>o[y]);if(m.length>1){requestAnimationFrame(()=>{var y;return(y=C.current)==null?void 0:y.focus()});return}if(m.length===1){(f=document.getElementById(p(m[0])))==null||f.focus();return}if(!t(s.epost,s.passord)){h(!0);return}N(!0)},"handleSubmit"),K=E?z.filter(r=>k[r]):[];return e.jsxs(e.Fragment,{children:[e.jsx("div",{role:"status",children:l&&e.jsx(Se,{})}),!l&&e.jsxs(we,{ingress:"Bruk e-postadressen og passordet du registrerte deg med.",children:[e.jsxs("form",{onSubmit:H,noValidate:!0,children:[e.jsx("div",{role:"alert",children:D&&e.jsx(g,{pb:8,children:e.jsx(Ee,{"data-color":"danger",title:"Vi fant ingen bruker med den e-postadressen og det passordet",children:"Sjekk at du har skrevet riktig, eller tilbakestill passordet."})})}),e.jsxs(g,{gap:8,children:[K.length>1&&e.jsxs(j,{ref:C,children:[e.jsx(j.Heading,{children:"For å logge inn må du rette opp dette:"}),e.jsx(j.List,{children:K.map(r=>e.jsx(j.Item,{children:e.jsx(j.Link,{href:`#${p(r)}`,children:k[r]})},r))})]}),e.jsxs(g,{gap:5,children:[e.jsx(R,{id:p("epost"),label:"E-postadresse",type:"email",autoComplete:"username",value:s.epost,onChange:B("epost"),onBlur:_("epost"),error:k.epost}),e.jsx(R,{id:p("passord"),label:"Passord",type:"password",autoComplete:"current-password",value:s.passord,onChange:B("passord"),onBlur:_("passord"),error:k.passord})]}),e.jsx(g,{children:e.jsx(O,{type:"submit",variant:"filled","data-color":"primary",size:"lg",className:b.knapp,children:"Logg inn"})})]})]}),e.jsx(Fe,{}),e.jsxs(Be,{className:b.hjelp,"data-color-variant":"subtle",children:["Problemer med å logge inn?",e.jsx("br",{}),e.jsx(M,{href:"#","data-color":"primary",children:"Opprett en bruker"})," ","eller"," ",e.jsx(M,{href:"#","data-color":"primary",children:"tilbakestill passordet"})]})]})]})},"MedPassord"),Te=a(({metode:t="engangskode",godkjenn:n=a(()=>!0,"godkjenn"),visFeil:s})=>t==="engangskode"?e.jsx(He,{godkjenn:n,visFeil:s}):e.jsx(Ke,{godkjenn:n,visFeil:s}),"Innlogging");Te.__docgenInfo={description:"",methods:[],displayName:"Innlogging",props:{metode:{required:!1,tsType:{name:"union",raw:"'engangskode' | 'passord'",elements:[{name:"literal",value:"'engangskode'"},{name:"literal",value:"'passord'"}]},description:"`engangskode`: e-post, så en kode på e-post. `passord`: e-post og passord.",defaultValue:{value:"'engangskode'",computed:!1}},godkjenn:{required:!1,tsType:{name:"signature",type:"function",raw:"(epost: string, hemmelighet: string) => boolean",signature:{arguments:[{type:{name:"string"},name:"epost"},{type:{name:"string"},name:"hemmelighet"}],return:{name:"boolean"}}},description:"Står for serveren i demoen: svarer om koden eller passordet hører til e-postadressen.",defaultValue:{value:"() => true",computed:!1}},visFeil:{required:!1,tsType:{name:"union",raw:"'tom' | 'avvist'",elements:[{name:"literal",value:"'tom'"},{name:"literal",value:"'avvist'"}]},description:"Bare for demoen: start i en feiltilstand, så den kan vises på dokumentasjonssiden uten at noen fyller\nut skjemaet. `tom`: brukeren har sendt inn uten å fylle ut. `avvist`: koden eller passordet stemmer ikke."}}};const Ve=`# Innlogging

Et eksempel på en innloggingsside: et kort midt på siden, med e-post og enten en engangskode på e-post eller et
passord. Det er ment som et utgangspunkt, ikke en fasit. Tilpass innloggingsmåte, tekster, lenker og det som skjer
etterpå til din egen løsning.

## Oppsett

- **Kortet** er en \`Surface\` med \`data-color="neutral"\`, \`data-color-variant="default"\`, ramme og \`radius="lg"\`,
  maks 30 rem bred, midt på en side med bakgrunnen \`--ds-color-primary-background-default\`.
- **Knapper og lenker i kortet trenger \`data-color="primary"\`**, ellers arver de \`neutral\` fra kortet.
- **Knappene fyller kortets bredde.** \`Button\` har \`width: fit-content\`, så sett \`width: 100%\` i CSS, med en
  selektor som er sterkere enn én klasse (for eksempel \`.kort .knapp\`).

## Tilgjengelighet

\`TextInput\` kobler label og feilmelding til feltet selv. Dette må du gjøre selv:

- **Sett \`type\` og \`autoComplete\`**, så nettleseren og passordbehandleren kan fylle ut, og telefonen kan foreslå
  koden (WCAG 1.3.5):

  | Felt                | \`type\`     | \`autoComplete\`     |
  | ------------------- | ---------- | ------------------ |
  | E-post, engangskode | \`email\`    | \`email\`            |
  | E-post, passord     | \`email\`    | \`username\`         |
  | Passord             | \`password\` | \`current-password\` |
  | Nytt passord        | \`password\` | \`new-password\`     |
  | Engangskode         | \`text\`     | \`one-time-code\`    |

  Gi kodefeltet \`inputMode="numeric"\`. Ikke bruk \`type="number"\`: det kan fjerne nuller foran.

- **Ikke gjør det vanskelig å lime inn.** Ikke blokker innliming i passord- eller kodefeltet, og ikke del koden opp
  i én boks per siffer (WCAG 3.3.8).
- **Gi «Logg inn» \`type="submit"\`.** \`Button\` er \`type="button"\` som standard, og uten det sender ikke Enter
  skjemaet.
- **Ikke deaktiver «Logg inn».** Vis feilen når brukeren trykker i stedet.
- **Flytt fokus dit brukeren skal videre**: til kodefeltet når det kommer til, tilbake til e-posten med «Bruk en
  annen e-postadresse», og til feltet ved én feil eller \`ErrorSummary\` ved flere.
- **Bruk \`readOnly\`, ikke \`disabled\`, på e-posten** når koden er sendt. Da kan den fortsatt nås med tab og leses
  av skjermleseren.
- **Vis avvist innlogging i et \`Alert\` inni et \`role="alert"\`-element som finnes fra start**, så det blir lest
  opp. Ikke si om det var e-posten eller passordet som var feil, og ikke tøm feltene.
- **Har koden en tidsfrist**, si hvor lenge den varer, og la brukeren be om en ny (WCAG 2.2.1).

## Slik settes det sammen

### Kortet

\`\`\`tsx
import { Heading, Paragraph, Surface } from '@kystverket/styrbord';

<Surface align="center" className={classes.side} px={4} py={18}>
  {/* .side { background: var(--ds-color-primary-background-default); } */}
  <Surface
    className={classes.kort} // width: 100%; max-width: 30rem;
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
      <Paragraph data-color-variant="subtle">Vi sender en engangskode til e-postadressen din.</Paragraph>
    </Surface>
    <form onSubmit={handleSubmit} noValidate>
      {/* feltene og knappene */}
    </form>
  </Surface>
</Surface>;
\`\`\`

### Engangskode

\`\`\`tsx
import { Button, Surface, TextInput } from '@kystverket/styrbord';

<Surface gap={8}>
  <Surface gap={5}>
    <TextInput
      id="innlogging-epost"
      label="E-postadresse"
      type="email"
      autoComplete="email"
      readOnly={steg === 'kode'}
      value={epost}
      onChange={setEpost}
      error={feil.epost}
    />
    {steg === 'kode' && (
      <TextInput
        id="innlogging-kode"
        label="Engangskode"
        description={\`Vi har sendt en engangskode til \${epost}.\`}
        inputMode="numeric"
        autoComplete="one-time-code"
        value={kode}
        onChange={setKode}
        error={feil.kode}
      />
    )}
  </Surface>

  <Surface gap={2}>
    <Button type="submit" variant="filled" data-color="primary" size="lg" className={classes.knapp}>
      {steg === 'epost' ? 'Send engangskode' : 'Logg inn'}
    </Button>
    {steg === 'kode' && (
      <Button type="button" variant="ghost" data-color="primary" onClick={byttEpost} className={classes.knapp}>
        Bruk en annen e-postadresse
      </Button>
    )}
  </Surface>
</Surface>;
\`\`\`

\`Button\` har \`width: fit-content\`, så bredden settes i CSS, med en selektor som er sterkere enn én klasse:

\`\`\`css
.kort .knapp {
  width: 100%;
}
\`\`\`

Flytt fokus til kodefeltet når det kommer til, og tilbake til e-posten med «Bruk en annen e-postadresse»:

\`\`\`tsx
useEffect(() => {
  if (!forsteRender) document.getElementById(\`innlogging-\${steg}\`)?.focus();
}, [steg]);
\`\`\`

### Passord

\`\`\`tsx
<TextInput
  id="innlogging-epost"
  label="E-postadresse"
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
\`\`\`

### Én feil eller flere

\`\`\`tsx
// I submit-handleren. ugyldige: feltene med feil, i feltenes rekkefølge.
if (ugyldige.length > 1) {
  requestAnimationFrame(() => oppsummeringRef.current?.focus());
  return;
}
if (ugyldige.length === 1) {
  document.getElementById(\`innlogging-\${ugyldige[0]}\`)?.focus();
  return;
}
\`\`\`

### Avvist innlogging

\`\`\`tsx
import { Alert } from '@kystverket/styrbord';

<div role="alert">
  {avvist && (
    <Alert data-color="danger" title="Vi fant ingen bruker med den e-postadressen og det passordet">
      Sjekk at du har skrevet riktig, eller tilbakestill passordet.
    </Alert>
  )}
</div>;
\`\`\`

### Hjelp

\`\`\`tsx
import { Divider, Link, Paragraph } from '@kystverket/styrbord';

<Divider />
<Paragraph className={classes.hjelp} data-color-variant="subtle"> {/* text-align: center */}
  Problemer med å logge inn?
  <br />
  <Link href="/ny-bruker" data-color="primary">Opprett en bruker</Link> eller <Link href="/glemt-passord" data-color="primary">tilbakestill passordet</Link>
</Paragraph>
\`\`\`

## Komponenter

\`TextInput\`, \`ErrorSummary\`, \`Alert\`, \`Button\`, \`Divider\`, \`Link\`, \`Surface\`, \`Heading\`, \`Paragraph\`.
`,{expect:d,userEvent:x,waitFor:Re,within:A}=__STORYBOOK_MODULE_TEST__,qe={title:"Mønstre/Skjema/Innlogging",component:Te,tags:["autodocs"],argTypes:{visFeil:{table:{disable:!0}}},parameters:{layout:"fullscreen",docs:{description:{component:Ve.replace(/^# .*\n/,"")},examplesFirst:!0}},decorators:[(t,{viewMode:n})=>n==="story"?e.jsx("div",{style:{display:"flex",flexDirection:"column",minHeight:"100vh"},children:e.jsx(t,{})}):e.jsx(t,{})]},w={args:{metode:"engangskode"}},S={args:{metode:"passord"}},T={name:"Engangskode: tom e-post",args:{metode:"engangskode",visFeil:"tom"},play:a(async({canvasElement:t})=>{const n=A(t);await d(n.getByText("Skriv inn e-postadressen din")).toBeInTheDocument(),await x.click(n.getByRole("button",{name:"Send engangskode"})),await d(n.getByLabelText("E-postadresse")).toHaveFocus()},"play")},I={name:"Engangskode: feil kode",args:{metode:"engangskode",godkjenn:a(()=>!1,"godkjenn"),visFeil:"avvist"},play:a(async({canvasElement:t})=>{const n=A(t),s=n.getByLabelText("Engangskode");await d(s).toHaveValue("123456"),await d(n.getByText(/Koden stemmer ikke/)).toBeInTheDocument(),await x.type(s,"7"),await d(n.queryByText(/Koden stemmer ikke/)).not.toBeInTheDocument(),await x.click(n.getByRole("button",{name:"Logg inn"})),await d(await n.findByText(/Koden stemmer ikke/)).toBeInTheDocument(),await d(s).toHaveFocus()},"play")},F={name:"Passord: tomt skjema",args:{metode:"passord",visFeil:"tom"},play:a(async({canvasElement:t})=>{const n=A(t);await x.click(n.getByRole("button",{name:"Logg inn"}));const s=await n.findByText("For å logge inn må du rette opp dette:");await Re(()=>d(s.closest("[tabindex]")).toHaveFocus()),await x.click(n.getByRole("link",{name:"Skriv inn passordet ditt"})),await d(n.getByLabelText("Passord")).toHaveFocus()},"play")},P={name:"Passord: avvist",args:{metode:"passord",godkjenn:a(()=>!1,"godkjenn"),visFeil:"avvist"},play:a(async({canvasElement:t})=>{const n=A(t),s="Vi fant ingen bruker med den e-postadressen og det passordet";await d(n.getByText(s)).toBeInTheDocument(),await x.type(n.getByLabelText("Passord"),"2"),await d(n.queryByText(s)).not.toBeInTheDocument(),await x.click(n.getByRole("button",{name:"Logg inn"})),await d(await n.findByText(s)).toBeInTheDocument()},"play")},Me=["Engangskode","Passord","EngangskodeTomEpost","EngangskodeFeilKode","PassordTomt","PassordAvvist"];var G,W,U,Y,Z;w.parameters={...w.parameters,docs:{...(G=w.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    metode: 'engangskode'
  }
}`,...(U=(W=w.parameters)==null?void 0:W.docs)==null?void 0:U.source},description:{story:"E-post først, så en engangskode på e-post. Slik er innloggingen i selvbetjeningen.",...(Z=(Y=w.parameters)==null?void 0:Y.docs)==null?void 0:Z.description}}};var J,Q,X,ee,ne;S.parameters={...S.parameters,docs:{...(J=S.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    metode: 'passord'
  }
}`,...(X=(Q=S.parameters)==null?void 0:Q.docs)==null?void 0:X.source},description:{story:"E-post og passord på én gang, med hjelpelenker under.",...(ne=(ee=S.parameters)==null?void 0:ee.docs)==null?void 0:ne.description}}};var te,se,ae,re,oe;T.parameters={...T.parameters,docs:{...(te=T.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'Engangskode: tom e-post',
  args: {
    metode: 'engangskode',
    visFeil: 'tom'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Skriv inn e-postadressen din')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Send engangskode'
    }));
    await expect(canvas.getByLabelText('E-postadresse')).toHaveFocus();
  }
}`,...(ae=(se=T.parameters)==null?void 0:se.docs)==null?void 0:ae.source},description:{story:"Tom e-post: én feil, så fokus går rett til feltet og ingen oppsummering vises.",...(oe=(re=T.parameters)==null?void 0:re.docs)==null?void 0:oe.description}}};var ie,de,le,pe,ge;I.parameters={...I.parameters,docs:{...(ie=I.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  name: 'Engangskode: feil kode',
  args: {
    metode: 'engangskode',
    godkjenn: () => false,
    visFeil: 'avvist'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const kode = canvas.getByLabelText('Engangskode');
    await expect(kode).toHaveValue('123456');
    await expect(canvas.getByText(/Koden stemmer ikke/)).toBeInTheDocument();
    // Feilen forsvinner når brukeren retter, og kommer tilbake hvis koden fortsatt er feil.
    await userEvent.type(kode, '7');
    await expect(canvas.queryByText(/Koden stemmer ikke/)).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Logg inn'
    }));
    await expect(await canvas.findByText(/Koden stemmer ikke/)).toBeInTheDocument();
    await expect(kode).toHaveFocus();
  }
}`,...(le=(de=I.parameters)==null?void 0:de.docs)==null?void 0:le.source},description:{story:"Koden stemmer ikke: feilen står på kodefeltet, og det brukeren skrev, blir stående.",...(ge=(pe=I.parameters)==null?void 0:pe.docs)==null?void 0:ge.description}}};var ce,me,ue,ke,ve;F.parameters={...F.parameters,docs:{...(ce=F.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Passord: tomt skjema',
  args: {
    metode: 'passord',
    visFeil: 'tom'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Logg inn'
    }));
    const summary = await canvas.findByText('For å logge inn må du rette opp dette:');
    // Oppsummeringen står der fra start, og fokus flyttes én frame etter innsendingen.
    await waitFor(() => expect(summary.closest('[tabindex]')).toHaveFocus());
    await userEvent.click(canvas.getByRole('link', {
      name: 'Skriv inn passordet ditt'
    }));
    await expect(canvas.getByLabelText('Passord')).toHaveFocus();
  }
}`,...(ue=(me=F.parameters)==null?void 0:me.docs)==null?void 0:ue.source},description:{story:"Begge feltene tomme: to feil, så feiloppsummeringen vises og tar fokus.",...(ve=(ke=F.parameters)==null?void 0:ke.docs)==null?void 0:ve.description}}};var fe,ye,xe,he,be;P.parameters={...P.parameters,docs:{...(fe=P.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: 'Passord: avvist',
  args: {
    metode: 'passord',
    godkjenn: () => false,
    visFeil: 'avvist'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const varsel = 'Vi fant ingen bruker med den e-postadressen og det passordet';
    await expect(canvas.getByText(varsel)).toBeInTheDocument();
    // Varselet forsvinner når brukeren endrer noe, og kommer tilbake ved neste avvisning.
    await userEvent.type(canvas.getByLabelText('Passord'), '2');
    await expect(canvas.queryByText(varsel)).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Logg inn'
    }));
    await expect(await canvas.findByText(varsel)).toBeInTheDocument();
  }
}`,...(xe=(ye=P.parameters)==null?void 0:ye.docs)==null?void 0:xe.source},description:{story:"Serveren avviser e-post og passord: et varsel som ikke sier hvilket av dem som er feil.",...(be=(he=P.parameters)==null?void 0:he.docs)==null?void 0:be.description}}};export{w as Engangskode,I as EngangskodeFeilKode,T as EngangskodeTomEpost,S as Passord,P as PassordAvvist,F as PassordTomt,Me as __namedExportsOrder,qe as default};
