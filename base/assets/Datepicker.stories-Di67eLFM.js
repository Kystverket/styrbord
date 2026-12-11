var te=Object.defineProperty;var r=(a,D)=>te(a,"name",{value:D,configurable:!0});import{S as se,j as ee,r as ne,aB as oe}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const ie=["2xs","xs","sm","md","lg","fit","full"],de=r(a=>{const[D,ae]=ne.useState(a.value),re=r(f=>{var k;ae(f),(k=a.onChange)==null||k.call(a,f)},"onChange");return ee.jsx(oe,{...a,value:D,onChange:re})},"Wrapper"),me={title:"Komponenter/Skjema/Datepicker",component:de,decorators:[se,a=>ee.jsx(a,{})],tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Tekstfelt for dato i formatet `dd.mm.åååå`, med en knapp som åpner nettleserens kalender. Datoen kan skrives med eller uten punktum, og med to- eller firesifret årstall; når feltet mister fokus, vises den som `dd.mm.åååå`. Et tosifret årstall tolkes som et år fra 80 år bakover til 19 år framover (i 2025: 1945–2044). En dato som ikke finnes (f.eks. `33.09.2001`) gir en egen feilmelding. Ugyldig tekst eller dato utenfor `minDate`/`maxDate` gir `onChange(undefined)` og en innebygd feilmelding når feltet mister fokus. `error` fra applikasjonen vises i stedet for den innebygde meldingen."}}},argTypes:{width:{control:"select",options:ie}}},e={label:"Datepicker",description:"Description",value:void 0,onChange:r(a=>console.log("onChange ",a),"onChange")},t={args:e},s={args:{...e,description:""}},n={args:{...e,value:new Date}},o={args:{...e,value:new Date,optional:!0}},i={args:{...e,value:new Date,optional:"Spesialtilpasset Verdi"}},d={args:{...e,value:new Date,required:!0}},l={args:{...e,value:new Date,error:"Error message"}},c={args:{...e,label:"Dato fra i dag",description:"Kun framtidige datoer kan velges",minDate:new Date}},u={args:{...e,label:"Dato til i dag",description:"Kun tidligere og dagens dato kan velges",maxDate:new Date}},m={args:{...e,label:"Velg dato innen 2 uker",description:"Du kan velge dato fra i dag og inntil 2 uker frem i tid",minDate:new Date,maxDate:new Date(Date.now()+336*60*60*1e3)}},p={args:{...e,value:new Date,disabled:!0}},g={args:{...e,value:new Date,readOnly:!0}},pe=["Default","WithoutDescription","WithValue","Optional","OptionalText","Required","WithError","WithMinDate","WithMaxDate","WithMinAndMaxDate","Disabled","ReadOnly"];var v,w,x;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: defaultProps
}`,...(x=(w=t.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var h,S,b;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: ''
  }
}`,...(b=(S=s.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var P,W,y;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date()
  }
}`,...(y=(W=n.parameters)==null?void 0:W.docs)==null?void 0:y.source}}};var E,O,M;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: true
  }
}`,...(M=(O=o.parameters)==null?void 0:O.docs)==null?void 0:M.source}}};var V,j,C;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(C=(j=i.parameters)==null?void 0:j.docs)==null?void 0:C.source}}};var K,R,q;d.parameters={...d.parameters,docs:{...(K=d.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    required: true
  }
}`,...(q=(R=d.parameters)==null?void 0:R.docs)==null?void 0:q.source}}};var T,A,_;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    error: 'Error message'
  }
}`,...(_=(A=l.parameters)==null?void 0:A.docs)==null?void 0:_.source}}};var z,B,U;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Dato fra i dag',
    description: 'Kun framtidige datoer kan velges',
    minDate: new Date()
  }
}`,...(U=(B=c.parameters)==null?void 0:B.docs)==null?void 0:U.source}}};var F,G,H;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Dato til i dag',
    description: 'Kun tidligere og dagens dato kan velges',
    maxDate: new Date()
  }
}`,...(H=(G=u.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var I,J,L;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Velg dato innen 2 uker',
    description: 'Du kan velge dato fra i dag og inntil 2 uker frem i tid',
    minDate: new Date(),
    maxDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 2 weeks from today
  }
}`,...(L=(J=m.parameters)==null?void 0:J.docs)==null?void 0:L.source}}};var N,Q,X;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    disabled: true
  }
}`,...(X=(Q=p.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,Z,$;g.parameters={...g.parameters,docs:{...(Y=g.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    readOnly: true
  }
}`,...($=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};export{t as Default,p as Disabled,o as Optional,i as OptionalText,g as ReadOnly,d as Required,l as WithError,u as WithMaxDate,m as WithMinAndMaxDate,c as WithMinDate,n as WithValue,s as WithoutDescription,pe as __namedExportsOrder,me as default};
