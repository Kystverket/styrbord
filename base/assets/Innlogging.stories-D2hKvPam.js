var ae=Object.defineProperty;var r=(s,e)=>ae(s,"name",{value:e,configurable:!0});import{r as d,j as n,d as p,aZ as D,H as oe,P as w,aq as R,aD as m,ah as ie,ax as le,as as A}from"./iframe-D43B1CCs.js";import"./preload-helper-WZGGo0DI.js";const H=["epost","passord"],y=r(s=>`innlogging-${s}`,"fieldId"),j=r(s=>{const e={};return s.epost.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.epost.trim())||(e.epost="E-postadressen må ha med @ og et domene, for eksempel navn@firma.no"):e.epost="Skriv inn e-postadressen din",s.passord||(e.passord="Skriv inn passordet ditt"),e},"validate"),ee=r(({godkjenn:s=r(()=>!0,"godkjenn")})=>{const[e,x]=d.useState({epost:"",passord:""}),[g,b]=d.useState({}),[E,ne]=d.useState(!1),[te,T]=d.useState(!1),[S,se]=d.useState(!1),L=d.useRef(null),I=r(t=>i=>{const l={...e,[t]:i};x(l),T(!1),g[t]&&b(v=>({...v,[t]:j(l)[t]}))},"change"),P=r(t=>()=>{!E&&!e[t]||b(i=>({...i,[t]:j(e)[t]}))},"blur"),re=r(t=>{var v;t.preventDefault();const i=j(e);ne(!0),b(i);const l=H.filter(f=>i[f]);if(l.length>1){requestAnimationFrame(()=>{var f;return(f=L.current)==null?void 0:f.focus()});return}if(l.length===1){(v=document.getElementById(y(l[0])))==null||v.focus();return}if(!s(e.epost,e.passord)){T(!0);return}se(!0)},"handleSubmit"),F=E?H.filter(t=>g[t]):[];return n.jsxs(p,{width:"form",gap:8,children:[n.jsx("div",{role:"status",children:S&&n.jsx(D,{"data-color":"success",title:"Du er logget inn",children:"I en ekte løsning sendes brukeren videre dit hen skulle."})}),!S&&n.jsx("form",{onSubmit:re,noValidate:!0,children:n.jsxs(p,{gap:8,children:[n.jsxs(p,{gap:2,children:[n.jsx(oe,{level:1,"data-size":"lg",children:"Logg inn"}),n.jsx(w,{children:"Alle feltene må fylles ut."})]}),n.jsxs(p,{gap:5,children:[n.jsx(R,{id:y("epost"),label:"E-post",type:"email",autoComplete:"username",value:e.epost,onChange:I("epost"),onBlur:P("epost"),error:g.epost}),n.jsx(R,{id:y("passord"),label:"Passord",type:"password",autoComplete:"current-password",value:e.passord,onChange:I("passord"),onBlur:P("passord"),error:g.passord})]}),n.jsx("div",{role:"alert",children:te&&n.jsx(D,{"data-color":"danger",title:"Vi fant ingen bruker med den e-postadressen og det passordet",children:"Sjekk at du har skrevet riktig, eller tilbakestill passordet."})}),F.length>1&&n.jsxs(m,{ref:L,children:[n.jsx(m.Heading,{children:"For å logge inn må du rette opp dette:"}),n.jsx(m.List,{children:F.map(t=>n.jsx(m.Item,{children:n.jsx(m.Link,{href:`#${y(t)}`,children:g[t]})},t))})]}),n.jsx(p,{horizontal:!0,children:n.jsx(ie,{type:"submit",variant:"filled",children:"Logg inn"})}),n.jsx(le,{}),n.jsxs(p,{gap:2,children:[n.jsx(w,{children:"Problemer med å logge inn?"}),n.jsxs(w,{children:[n.jsx(A,{href:"#",children:"Tilbakestill passordet"})," eller ",n.jsx(A,{href:"#",children:"opprett en bruker"}),"."]})]})]})})]})},"Innlogging");ee.__docgenInfo={description:"",methods:[],displayName:"Innlogging",props:{godkjenn:{required:!1,tsType:{name:"signature",type:"function",raw:"(epost: string, passord: string) => boolean",signature:{arguments:[{type:{name:"string"},name:"epost"},{type:{name:"string"},name:"passord"}],return:{name:"boolean"}}},description:"Står for serveren i demoen: svarer om e-post og passord hører sammen.",defaultValue:{value:"() => true",computed:!1}}}};const de=`# Innlogging

Et kort skjema på én side med e-post og passord, der feil i feltene vises på feltet og feil fra serveren vises
som et varsel som ikke sier hvilket av feltene som er feil.

## Når du bruker mønsteret

Når en løsning har egen innlogging med e-post og passord. Det samme gjelder andre korte skjemaer der alle
feltene og knappen får plass på skjermen samtidig, som et søk eller en kode på e-post. Lengre skjemaer følger
mønsteret Søknadsskjema.

## Regler

Reglene i \`skjema.md\` og \`knapper.md\` i veiledningen gjelder også her. Dette er det som er særlig for
innlogging:

- **\`type\` og \`autoComplete\`**: \`type="email"\` + \`autoComplete="username"\` på e-post og \`type="password"\` +
  \`autoComplete="current-password"\` på passordet. Da kan passordbehandleren fylle ut begge. Bruk
  \`new-password\` når brukeren lager et passord.
- **Én feil: fokus til feltet.** Er det bare én feil, står meldingen på feltet, og fokus flyttes dit. Er det
  flere, vises \`ErrorSummary\` rett over knappen og tar fokus.
- **Feil e-post eller passord er ikke en feltfeil.** Serveren vet ikke hvilket av dem som er feil, og skal ikke
  si det. Vis et \`Alert data-color="danger"\` i et \`role="alert"\`-element som finnes fra start, rett over
  knappen. Si hva brukeren kan gjøre: sjekke det hen har skrevet, eller tilbakestille passordet. Varselet
  forsvinner når brukeren begynner å skrive igjen.
- **Ikke tøm feltene** når innloggingen avvises. Brukeren skal kunne rette en skrivefeil.
- **«Logg inn» til venstre, i vanlig bredde**, som andre hovedhandlinger, ikke over hele skjemaets bredde.
- **«Tilbakestill passordet» og «Opprett en bruker» er lenker** (\`Link\`), fordi de går til andre sider. De står
  under knappen, skilt fra skjemaet med \`Divider\`.

## Slik settes det sammen

### Feltene

\`\`\`tsx
import { TextInput } from '@kystverket/styrbord';

<TextInput
  id="innlogging-epost"
  label="E-post"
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
import { Divider, Link, Paragraph, Surface } from '@kystverket/styrbord';

<Divider />
<Surface gap={2}>
  <Paragraph>Problemer med å logge inn?</Paragraph>
  <Paragraph>
    <Link href="/glemt-passord">Tilbakestill passordet</Link> eller <Link href="/ny-bruker">opprett en bruker</Link>.
  </Paragraph>
</Surface>
\`\`\`

## Komponenter

\`TextInput\`, \`ErrorSummary\`, \`Alert\`, \`Button\`, \`Divider\`, \`Link\`, \`Surface\`, \`Heading\`, \`Paragraph\`.
`,{expect:a,userEvent:o,within:B}=__STORYBOOK_MODULE_TEST__,ce={title:"Patterns/Forms/Innlogging",component:ee,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:de.replace(/^# .*\n/,"")}}}},h={},c={name:"Tom innlogging",play:r(async({canvasElement:s})=>{const e=B(s);await o.click(e.getByRole("button",{name:"Logg inn"}));const x=await e.findByText("For å logge inn må du rette opp dette:");await a(x.closest("[tabindex]")).toHaveFocus(),await a(e.getByRole("link",{name:"Skriv inn passordet ditt"})).toHaveAttribute("href","#innlogging-passord"),await o.click(e.getByRole("link",{name:"Skriv inn passordet ditt"})),await a(e.getByLabelText("Passord")).toHaveFocus()},"play")},u={name:"Mangler passord",play:r(async({canvasElement:s})=>{const e=B(s);await o.type(e.getByLabelText("E-post"),"kari@example.no"),await o.click(e.getByRole("button",{name:"Logg inn"})),await a(e.getByLabelText("Passord")).toHaveFocus(),await a(e.getByText("Skriv inn passordet ditt")).toBeInTheDocument(),await a(e.queryByText("For å logge inn må du rette opp dette:")).not.toBeInTheDocument()},"play")},k={name:"Feil passord",args:{godkjenn:r(()=>!1,"godkjenn")},play:r(async({canvasElement:s})=>{const e=B(s);await o.type(e.getByLabelText("E-post"),"kari@example.no"),await o.type(e.getByLabelText("Passord"),"feil-passord"),await o.click(e.getByRole("button",{name:"Logg inn"})),await a(await e.findByText("Vi fant ingen bruker med den e-postadressen og det passordet")).toBeInTheDocument()},"play")},ue=["Default","TomInnlogging","ManglerPassord","FeilPassord"];var C,_,V;h.parameters={...h.parameters,docs:{...(C=h.parameters)==null?void 0:C.docs,source:{originalSource:"{}",...(V=(_=h.parameters)==null?void 0:_.docs)==null?void 0:V.source}}};var O,q,M,$,N;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Tom innlogging',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Logg inn'
    }));
    const summary = await canvas.findByText('For å logge inn må du rette opp dette:');
    await expect(summary.closest('[tabindex]')).toHaveFocus();
    await expect(canvas.getByRole('link', {
      name: 'Skriv inn passordet ditt'
    })).toHaveAttribute('href', '#innlogging-passord');
    await userEvent.click(canvas.getByRole('link', {
      name: 'Skriv inn passordet ditt'
    }));
    await expect(canvas.getByLabelText('Passord')).toHaveFocus();
  }
}`,...(M=(q=c.parameters)==null?void 0:q.docs)==null?void 0:M.source},description:{story:"Begge feltene tomme: to feil, så feiloppsummeringen vises og tar fokus.",...(N=($=c.parameters)==null?void 0:$.docs)==null?void 0:N.description}}};var z,K,U,Y,Z;u.parameters={...u.parameters,docs:{...(z=u.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Mangler passord',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('E-post'), 'kari@example.no');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Logg inn'
    }));
    await expect(canvas.getByLabelText('Passord')).toHaveFocus();
    await expect(canvas.getByText('Skriv inn passordet ditt')).toBeInTheDocument();
    await expect(canvas.queryByText('For å logge inn må du rette opp dette:')).not.toBeInTheDocument();
  }
}`,...(U=(K=u.parameters)==null?void 0:K.docs)==null?void 0:U.source},description:{story:"Bare passordet mangler: én feil trenger ingen oppsummering, fokus går rett til feltet.",...(Z=(Y=u.parameters)==null?void 0:Y.docs)==null?void 0:Z.description}}};var G,J,Q,W,X;k.parameters={...k.parameters,docs:{...(G=k.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Feil passord',
  args: {
    godkjenn: () => false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText('E-post'), 'kari@example.no');
    await userEvent.type(canvas.getByLabelText('Passord'), 'feil-passord');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Logg inn'
    }));
    await expect(await canvas.findByText('Vi fant ingen bruker med den e-postadressen og det passordet')).toBeInTheDocument();
  }
}`,...(Q=(J=k.parameters)==null?void 0:J.docs)==null?void 0:Q.source},description:{story:"Serveren avviser e-post og passord: et varsel som ikke sier hvilket av dem som er feil.",...(X=(W=k.parameters)==null?void 0:W.docs)==null?void 0:X.description}}};export{h as Default,k as FeilPassord,u as ManglerPassord,c as TomInnlogging,ue as __namedExportsOrder,ce as default};
