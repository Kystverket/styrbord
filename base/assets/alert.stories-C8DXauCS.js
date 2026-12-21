var ce=Object.defineProperty;var r=(s,D)=>ce(s,"name",{value:D,configurable:!0});import{S as me,a$ as a,j as t,d as le,r as ue,ai as ge}from"./iframe-BInDKnrr.js";import"./preload-helper-WZGGo0DI.js";const ke={title:"Komponenter/Tilbakemelding/Alert",component:a,decorators:[me],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{examplesFirst:!0,description:{component:'\nBruk `Alert` sparsomt: når noe brukeren ikke ventet, har skjedd, og hen trenger å vite det nå. Flere varsler på samme side er ofte et tegn på at noen av dem kan være noe annet. Mer i `docs/varsler.md` i pakken, og i [dokumentasjonen fra Designsystemet](https://designsystemet.no/no/components/docs/alert/overview).\n\n## Egnet til\n- En handling brukeren startet, feilet. Legg den nær det det gjelder, med en vei videre («Prøv igjen»).\n- Noe lyktes, men resultatet synes ikke på siden (`data-color="success"`).\n- Feil eller viktige hendelser i systemet.\n\n## Uegnet til\n- Noe som laster. Bruk statustekst i et `role="status"`-område, eventuelt med `Spinner`.\n- Informasjon som alltid står der. Bruk vanlig tekst, eller `Card`.\n- Feil i skjema. Bruk `error` på feltet, og `ErrorSummary` når det er flere.\n- Å bekrefte noe brukeren kan se har skjedd. Resultatet er bekreftelsen.\n- Valg brukeren må ta før hen kan fortsette. Bruk `Dialog`.\n- Å fremheve innhold visuelt.\n        '}}}},e={text:"Bruk dette tekstfeltet til å beskrive hva varslingen handler om. Du kan bruke så mange linjer du har behov for, men prøv likevel å være kort og konsis."},n={args:e},o={args:{...e,title:"Informativ tittel","data-color":"warning"}},i={args:{...e,"data-color":"success"}},l={args:{...e,"data-color":"danger"}},d={args:{...e,"data-color":"danger"}},c={args:{...e,title:"Informativ tittel","data-size":"sm"}},m={args:{...e,title:"Informativ tittel","data-size":"md"}},u={args:{...e,title:"Informativ tittel","data-size":"lg",onDismiss:r(()=>{},"onDismiss")}},g={args:e,render:r(s=>t.jsxs(le,{gap:4,children:[t.jsx(a,{...s,title:"Informativ tittel","data-size":"sm",onDismiss:r(()=>{},"onDismiss")}),t.jsx(a,{...s,title:"Informativ tittel","data-size":"md",onDismiss:r(()=>{},"onDismiss")}),t.jsx(a,{...s,title:"Informativ tittel","data-size":"lg",onDismiss:r(()=>{},"onDismiss")})]}),"render")},p={args:e,render:r(function(){const[D,de]=ue.useState(!1);return t.jsxs(le,{gap:4,align:"start",children:[t.jsx(ge,{variant:"outline",onClick:r(()=>de(!0),"onClick"),children:"Lagre"}),t.jsx("div",{role:"status",children:D&&t.jsx(a,{"data-color":"success",text:"Endringene er lagret."})})]})},"Render")},f={args:{...e,text:"Kort melding",onDismiss:r(()=>{},"onDismiss")}},v={args:{...e,title:"",text:"Feil under opplasting","data-color":"danger",onDismiss:r(()=>{},"onDismiss")}},k={args:{...e,title:"",text:"Feil under opplasting","data-color":"danger","border-style":"none",onDismiss:r(()=>{},"onDismiss")}},S={args:{...e,"data-color":"lyng"}},Se=["Default","Warning","Success","Danger","DangerAlt","SmallSize","NormalSize","LargeSizeWithDismiss","AllSizes","AnnouncedAfterAction","DefaultKort","WithErrorDismiss","WithoutBorderAndRoundedCorners","Lyng"];var x,h,z;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: defaultProps
}`,...(z=(h=n.parameters)==null?void 0:h.docs)==null?void 0:z.source}}};var A,j,P;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    title: 'Informativ tittel',
    'data-color': 'warning'
  }
}`,...(P=(j=o.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};var I,y,b;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    'data-color': 'success'
  }
}`,...(b=(y=i.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var E,B,F;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    'data-color': 'danger'
  }
}`,...(F=(B=l.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var W,L,R;d.parameters={...d.parameters,docs:{...(W=d.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    'data-color': 'danger'
  }
}`,...(R=(L=d.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};var C,K,N;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    title: 'Informativ tittel',
    'data-size': 'sm'
  }
}`,...(N=(K=c.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};var w,T,_;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    title: 'Informativ tittel',
    'data-size': 'md'
  }
}`,...(_=(T=m.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};var M,O,U;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    title: 'Informativ tittel',
    'data-size': 'lg',
    onDismiss: () => {}
  }
}`,...(U=(O=u.parameters)==null?void 0:O.docs)==null?void 0:U.source}}};var V,$,q;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: defaultProps,
  render: args => <Surface gap={4}>
      <Alert {...args} title="Informativ tittel" data-size="sm" onDismiss={() => {}} />
      <Alert {...args} title="Informativ tittel" data-size="md" onDismiss={() => {}} />
      <Alert {...args} title="Informativ tittel" data-size="lg" onDismiss={() => {}} />
    </Surface>
}`,...(q=($=g.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var G,H,J;p.parameters={...p.parameters,docs:{...(G=p.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: defaultProps,
  render: function Render() {
    const [saved, setSaved] = useState(false);
    return <Surface gap={4} align="start">
        <Button variant="outline" onClick={() => setSaved(true)}>
          Lagre
        </Button>
        {/* role må stå på et element som finnes før varselet settes inn, ellers leses det ikke opp. */}
        <div role="status">{saved && <Alert data-color="success" text="Endringene er lagret." />}</div>
      </Surface>;
  }
}`,...(J=(H=p.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var Q,X,Y;f.parameters={...f.parameters,docs:{...(Q=f.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    text: 'Kort melding',
    onDismiss: () => {}
  }
}`,...(Y=(X=f.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;v.parameters={...v.parameters,docs:{...(Z=v.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    title: '',
    text: 'Feil under opplasting',
    'data-color': 'danger',
    onDismiss: () => {}
  }
}`,...(re=(ee=v.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var te,se,ae;k.parameters={...k.parameters,docs:{...(te=k.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    title: '',
    text: 'Feil under opplasting',
    'data-color': 'danger',
    'border-style': 'none',
    onDismiss: () => {}
  }
}`,...(ae=(se=k.parameters)==null?void 0:se.docs)==null?void 0:ae.source}}};var ne,oe,ie;S.parameters={...S.parameters,docs:{...(ne=S.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    'data-color': 'lyng'
  }
}`,...(ie=(oe=S.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};export{g as AllSizes,p as AnnouncedAfterAction,l as Danger,d as DangerAlt,n as Default,f as DefaultKort,u as LargeSizeWithDismiss,S as Lyng,m as NormalSize,c as SmallSize,i as Success,o as Warning,v as WithErrorDismiss,k as WithoutBorderAndRoundedCorners,Se as __namedExportsOrder,ke as default};
