var te=Object.defineProperty;var r=(a,D)=>te(a,"name",{value:D,configurable:!0});import{S as se,j as ee,r as ne,aC as oe}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const ie=["2xs","xs","sm","md","lg","fit","full"],le=r(a=>{const[D,ae]=ne.useState(a.value),re=r(f=>{var k;ae(f),(k=a.onChange)==null||k.call(a,f)},"onChange");return ee.jsx(oe,{...a,value:D,onChange:re})},"Wrapper"),me={title:"Komponenter/Skjema/DateTimePicker",component:le,decorators:[se,a=>ee.jsx(a,{})],tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Tekstfelt for dato og klokkeslett i formatet `dd.mm.åååå tt:mm`, med en knapp som åpner nettleserens dato- og klokkeslettvelger. Skilletegnene er valgfrie: når feltet mister fokus, vises tidspunktet som `dd.mm.åååå tt:mm`. Årstallet kan også ha to sifre (`1209011430` eller `120901 1430`), og tolkes da som for `Datepicker`. Et tidspunkt som ikke finnes (f.eks. `33.09.2001 25:00`) gir en egen feilmelding. Ugyldig tekst eller tidspunkt utenfor `minDate`/`maxDate` (sammenlignet på minuttet) gir `onChange(undefined)` og en innebygd feilmelding når feltet mister fokus. `error` fra applikasjonen vises i stedet for den innebygde meldingen."}}},argTypes:{width:{control:"select",options:ie}}},e={label:"DateTimePicker",description:"Description",value:void 0,width:"full",onChange:r(a=>console.log("onChange ",a),"onChange")},t={args:e},s={args:{...e,value:new Date,optional:!0}},n={args:{...e,value:new Date,optional:"Spesialtilpasset Verdi"}},o={args:{...e,value:new Date,required:!0}},i={args:{...e,description:""}},l={args:{...e,value:new Date}},d={args:{...e,value:new Date,error:"Error message"}},c={args:{...e,label:"Dato fra i dag",description:"Kun framtidige datoer kan velges",minDate:new Date}},u={args:{...e,label:"Dato til i dag",description:"Kun tidligere og dagens dato kan velges",maxDate:new Date}},m={args:{...e,label:"Velg dato innen 2 uker",description:"Du kan velge dato fra i dag og inntil 2 uker frem i tid",minDate:new Date,maxDate:new Date(Date.now()+336*60*60*1e3)}},p={args:{...e,value:new Date,disabled:!0}},g={args:{...e,value:new Date,readOnly:!0}},pe=["Default","Optional","OptionalText","Required","WithoutDescription","WithValue","WithError","WithMinDate","WithMaxDate","WithMinAndMaxDate","Disabled","ReadOnly"];var v,w,h;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: defaultProps
}`,...(h=(w=t.parameters)==null?void 0:w.docs)==null?void 0:h.source}}};var x,S,P;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: true
  }
}`,...(P=(S=s.parameters)==null?void 0:S.docs)==null?void 0:P.source}}};var b,W,y;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(y=(W=n.parameters)==null?void 0:W.docs)==null?void 0:y.source}}};var O,E,M;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    required: true
  }
}`,...(M=(E=o.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};var T,V,j;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: ''
  }
}`,...(j=(V=i.parameters)==null?void 0:V.docs)==null?void 0:j.source}}};var C,K,R;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date()
  }
}`,...(R=(K=l.parameters)==null?void 0:K.docs)==null?void 0:R.source}}};var q,A,_;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    error: 'Error message'
  }
}`,...(_=(A=d.parameters)==null?void 0:A.docs)==null?void 0:_.source}}};var z,U,B;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Dato fra i dag',
    description: 'Kun framtidige datoer kan velges',
    minDate: new Date()
  }
}`,...(B=(U=c.parameters)==null?void 0:U.docs)==null?void 0:B.source}}};var F,G,H;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...($=(Z=g.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};export{t as Default,p as Disabled,s as Optional,n as OptionalText,g as ReadOnly,o as Required,d as WithError,u as WithMaxDate,m as WithMinAndMaxDate,c as WithMinDate,l as WithValue,i as WithoutDescription,pe as __namedExportsOrder,me as default};
