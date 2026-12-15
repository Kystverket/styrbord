var X=Object.defineProperty;var t=(e,n)=>X(e,"name",{value:n,configurable:!0});import{S as Y,j as r,r as Z,aR as $}from"./iframe-BDfvYQv3.js";import{c as ee}from"./Cat 1-CDyACPiq.js";import{c as re}from"./Cat 2-CSvMt87v.js";import{c as ne}from"./Cat 3-BufVA38a.js";import"./preload-helper-WZGGo0DI.js";const ae=t(({value:e,...n})=>{const[Q,T]=Z.useState(e);return r.jsx($,{...n,value:Q,onChange:t(k=>{var b;T(k),(b=n.onChange)==null||b.call(n,k)},"onChange")})},"Wrapper"),ce={title:"Komponenter/Skjema/RadioCardGroup",component:ae,decorators:[Y],tags:["autodocs","kyv"],parameters:{docs:{description:{component:'Ett valg blant noen få alternativer, vist som store kort med ikon og tekst. Det er en ekte radiogruppe: `fieldset` med `legend`, og en skjult `input type="radio"` i hvert kort. Skjermlesere leser gruppenavnet og hvilket kort som er valgt, og piltastene flytter valget. Bruk `BorderedRadioGroup` når alternativene ikke har ikon eller bilde.'}}}},a={label:"Hvor fornøyd er du med tjenesten?",options:[{value:"svaert-misfornoyd",label:"Svært misfornøyd",icon:"sentiment_very_dissatisfied"},{value:"misfornoyd",label:"Misfornøyd",icon:"sentiment_dissatisfied"},{value:"fornoyd",label:"Fornøyd",icon:"sentiment_satisfied"},{value:"svaert-fornoyd",label:"Svært fornøyd",icon:"sentiment_very_satisfied"}]},s={name:"Fornøydhet",args:a},o={name:"Med beskrivelse",args:{label:"Hvordan vil du motta svar?",description:"Du kan endre dette senere under Min profil.",value:"epost",options:[{value:"epost",label:"E-post",description:"Svar innen to dager",icon:"mail"},{value:"digipost",label:"Digital postkasse",description:"Digipost eller e-Boks",icon:"inbox"},{value:"brev",label:"Brev",description:"Svar innen to uker",icon:"description"}]}},i={name:"Med feil",args:{...a,error:"Velg hvor fornøyd du er med tjenesten"}},l={args:{...a,optional:!0}},d={args:{...a,value:"fornoyd",disabled:!0}},c={name:"Deaktivert alternativ",args:{...a,options:a.options.map((e,n)=>n===0?{...e,disabled:!0}:e)}},p={args:{...a,value:"svaert-fornoyd",readonly:!0}},m={name:"Uten ikon",args:{label:"Hvor ofte bruker du tjenesten?",options:[{value:"daglig",label:"Daglig"},{value:"ukentlig",label:"Ukentlig"},{value:"sjeldnere",label:"Sjeldnere"}]}},u={name:"Med bilde",args:{label:"Hvilken katt vil du adoptere?",options:[{value:"pus",label:"Pus",icon:r.jsx("img",{src:ee,alt:""})},{value:"findus",label:"Findus",icon:r.jsx("img",{src:re,alt:""})},{value:"garfield",label:"Garfield",icon:r.jsx("img",{src:ne,alt:""})}]},decorators:[e=>r.jsx("div",{style:{"--radio-card-media-size":"var(--ds-size-22)"},children:r.jsx(e,{})})],parameters:{docs:{description:{story:'Et eget `<img>` i `icon` får ikonets høyde og beholder formatet. Høyden settes med `--radio-card-media-size` på et element rundt gruppen. Gi bildet `alt=""`: det er pynt, og `label` sier hva kortet betyr.'}}}},g=t(({color:e})=>r.jsx("span",{"data-color":e,style:{display:"block",width:"var(--ds-size-12)",height:"var(--ds-size-12)",borderRadius:"var(--ds-border-radius-full)",backgroundColor:"var(--ds-color-base-default)"}}),"Swatch"),v={name:"Med eget element",args:{label:"Velg farge på merket",options:[{value:"primary",label:"Blå",icon:r.jsx(g,{color:"primary"})},{value:"success",label:"Grønn",icon:r.jsx(g,{color:"success"})},{value:"warning",label:"Oransje",icon:r.jsx(g,{color:"warning"})}]},parameters:{docs:{description:{story:"Hvilket som helst element kan stå i stedet for ikonet, og beholder sin egen størrelse. Det skjules for skjermlesere, så det kan ikke inneholde noe interaktivt."}}}},pe=["Fornoydhet","MedBeskrivelse","MedFeil","Valgfritt","Deaktivert","DeaktivertAlternativ","Skrivebeskyttet","UtenIkon","MedBilde","MedEgetElement"];var f,y,S;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Fornøydhet',
  args: satisfactionProps
}`,...(S=(y=s.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var h,x,j;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Med beskrivelse',
  args: {
    label: 'Hvordan vil du motta svar?',
    description: 'Du kan endre dette senere under Min profil.',
    value: 'epost',
    options: [{
      value: 'epost',
      label: 'E-post',
      description: 'Svar innen to dager',
      icon: 'mail'
    }, {
      value: 'digipost',
      label: 'Digital postkasse',
      description: 'Digipost eller e-Boks',
      icon: 'inbox'
    }, {
      value: 'brev',
      label: 'Brev',
      description: 'Svar innen to uker',
      icon: 'description'
    }]
  }
}`,...(j=(x=o.parameters)==null?void 0:x.docs)==null?void 0:j.source}}};var M,D,E;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Med feil',
  args: {
    ...satisfactionProps,
    error: 'Velg hvor fornøyd du er med tjenesten'
  }
}`,...(E=(D=i.parameters)==null?void 0:D.docs)==null?void 0:E.source}}};var F,B,H;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...satisfactionProps,
    optional: true
  }
}`,...(H=(B=l.parameters)==null?void 0:B.docs)==null?void 0:H.source}}};var P,w,G;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...satisfactionProps,
    value: 'fornoyd',
    disabled: true
  }
}`,...(G=(w=d.parameters)==null?void 0:w.docs)==null?void 0:G.source}}};var z,_,V;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Deaktivert alternativ',
  args: {
    ...satisfactionProps,
    options: satisfactionProps.options.map((option, index) => index === 0 ? {
      ...option,
      disabled: true
    } : option)
  }
}`,...(V=(_=c.parameters)==null?void 0:_.docs)==null?void 0:V.source}}};var C,R,U;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...satisfactionProps,
    value: 'svaert-fornoyd',
    readonly: true
  }
}`,...(U=(R=p.parameters)==null?void 0:R.docs)==null?void 0:U.source}}};var O,A,I;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Uten ikon',
  args: {
    label: 'Hvor ofte bruker du tjenesten?',
    options: [{
      value: 'daglig',
      label: 'Daglig'
    }, {
      value: 'ukentlig',
      label: 'Ukentlig'
    }, {
      value: 'sjeldnere',
      label: 'Sjeldnere'
    }]
  }
}`,...(I=(A=m.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var K,W,q;u.parameters={...u.parameters,docs:{...(K=u.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Med bilde',
  args: {
    label: 'Hvilken katt vil du adoptere?',
    options: [{
      value: 'pus',
      label: 'Pus',
      icon: <img src={cat1} alt="" />
    }, {
      value: 'findus',
      label: 'Findus',
      icon: <img src={cat2} alt="" />
    }, {
      value: 'garfield',
      label: 'Garfield',
      icon: <img src={cat3} alt="" />
    }]
  },
  decorators: [Story => <div style={{
    '--radio-card-media-size': 'var(--ds-size-22)'
  } as CSSProperties}>
        <Story />
      </div>],
  parameters: {
    docs: {
      description: {
        story: 'Et eget \`<img>\` i \`icon\` får ikonets høyde og beholder formatet. Høyden settes med ' + '\`--radio-card-media-size\` på et element rundt gruppen. Gi bildet \`alt=""\`: det er pynt, og ' + '\`label\` sier hva kortet betyr.'
      }
    }
  }
}`,...(q=(W=u.parameters)==null?void 0:W.docs)==null?void 0:q.source}}};var J,L,N;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Med eget element',
  args: {
    label: 'Velg farge på merket',
    options: [{
      value: 'primary',
      label: 'Blå',
      icon: <Swatch color="primary" />
    }, {
      value: 'success',
      label: 'Grønn',
      icon: <Swatch color="success" />
    }, {
      value: 'warning',
      label: 'Oransje',
      icon: <Swatch color="warning" />
    }]
  },
  parameters: {
    docs: {
      description: {
        story: 'Hvilket som helst element kan stå i stedet for ikonet, og beholder sin egen størrelse. Det skjules ' + 'for skjermlesere, så det kan ikke inneholde noe interaktivt.'
      }
    }
  }
}`,...(N=(L=v.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};export{d as Deaktivert,c as DeaktivertAlternativ,s as Fornoydhet,o as MedBeskrivelse,u as MedBilde,v as MedEgetElement,i as MedFeil,p as Skrivebeskyttet,m as UtenIkon,l as Valgfritt,pe as __namedExportsOrder,ce as default};
