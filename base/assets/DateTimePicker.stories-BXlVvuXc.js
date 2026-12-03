import{S as re,j as Z,r as te,aC as se}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const ne=["2xs","xs","sm","md","lg","fit","full"],oe=a=>{const[$,ee]=te.useState(a.value),ae=g=>{var D;ee(g),(D=a.onChange)==null||D.call(a,g)};return Z.jsx(se,{...a,value:$,onChange:ae})},de={title:"Components/Form/DateTimePicker",component:oe,decorators:[re,a=>Z.jsx(a,{})],tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Tekstfelt for dato og klokkeslett i formatet `dd.mm.åååå tt:mm`, med en knapp som åpner nettleserens dato- og klokkeslettvelger. Skilletegnene er valgfrie: når feltet mister fokus, vises tidspunktet som `dd.mm.åååå tt:mm`. Årstallet kan også ha to sifre (`1209011430` eller `120901 1430`), og tolkes da som for `Datepicker`. Et tidspunkt som ikke finnes (f.eks. `33.09.2001 25:00`) gir en egen feilmelding. Ugyldig tekst eller tidspunkt utenfor `minDate`/`maxDate` (sammenlignet på minuttet) gir `onChange(undefined)` og en innebygd feilmelding når feltet mister fokus. `error` fra applikasjonen vises i stedet for den innebygde meldingen."}}},argTypes:{width:{control:"select",options:ne}}},e={label:"DateTimePicker",description:"Description",value:void 0,width:"full",onChange:a=>console.log("onChange ",a)},r={args:e},t={args:{...e,value:new Date,optional:!0}},s={args:{...e,value:new Date,optional:"Spesialtilpasset Verdi"}},n={args:{...e,value:new Date,required:!0}},o={args:{...e,description:""}},i={args:{...e,value:new Date}},l={args:{...e,value:new Date,error:"Error message"}},d={args:{...e,label:"Dato fra i dag",description:"Kun framtidige datoer kan velges",minDate:new Date}},c={args:{...e,label:"Dato til i dag",description:"Kun tidligere og dagens dato kan velges",maxDate:new Date}},u={args:{...e,label:"Velg dato innen 2 uker",description:"Du kan velge dato fra i dag og inntil 2 uker frem i tid",minDate:new Date,maxDate:new Date(Date.now()+336*60*60*1e3)}},m={args:{...e,value:new Date,disabled:!0}},p={args:{...e,value:new Date,readOnly:!0}},ce=["Default","Optional","OptionalText","Required","WithoutDescription","WithValue","WithError","WithMinDate","WithMaxDate","WithMinAndMaxDate","Disabled","ReadOnly"];var f,k,v;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: defaultProps
}`,...(v=(k=r.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var w,h,x;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: true
  }
}`,...(x=(h=t.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var S,P,b;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(b=(P=s.parameters)==null?void 0:P.docs)==null?void 0:b.source}}};var W,y,O;n.parameters={...n.parameters,docs:{...(W=n.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    required: true
  }
}`,...(O=(y=n.parameters)==null?void 0:y.docs)==null?void 0:O.source}}};var E,M,C;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: ''
  }
}`,...(C=(M=o.parameters)==null?void 0:M.docs)==null?void 0:C.source}}};var T,V,j;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date()
  }
}`,...(j=(V=i.parameters)==null?void 0:V.docs)==null?void 0:j.source}}};var R,q,K;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    error: 'Error message'
  }
}`,...(K=(q=l.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};var A,_,z;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Dato fra i dag',
    description: 'Kun framtidige datoer kan velges',
    minDate: new Date()
  }
}`,...(z=(_=d.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var F,U,B;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Dato til i dag',
    description: 'Kun tidligere og dagens dato kan velges',
    maxDate: new Date()
  }
}`,...(B=(U=c.parameters)==null?void 0:U.docs)==null?void 0:B.source}}};var G,H,I;u.parameters={...u.parameters,docs:{...(G=u.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Velg dato innen 2 uker',
    description: 'Du kan velge dato fra i dag og inntil 2 uker frem i tid',
    minDate: new Date(),
    maxDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 2 weeks from today
  }
}`,...(I=(H=u.parameters)==null?void 0:H.docs)==null?void 0:I.source}}};var J,L,N;m.parameters={...m.parameters,docs:{...(J=m.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    disabled: true
  }
}`,...(N=(L=m.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};var Q,X,Y;p.parameters={...p.parameters,docs:{...(Q=p.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    readOnly: true
  }
}`,...(Y=(X=p.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};export{r as Default,m as Disabled,t as Optional,s as OptionalText,p as ReadOnly,n as Required,l as WithError,c as WithMaxDate,u as WithMinAndMaxDate,d as WithMinDate,i as WithValue,o as WithoutDescription,ce as __namedExportsOrder,de as default};
