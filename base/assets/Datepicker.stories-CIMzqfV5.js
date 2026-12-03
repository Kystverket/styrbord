import{S as re,j as Z,r as te,aB as se}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const ne=["2xs","xs","sm","md","lg","fit","full"],oe=a=>{const[$,ee]=te.useState(a.value),ae=g=>{var D;ee(g),(D=a.onChange)==null||D.call(a,g)};return Z.jsx(se,{...a,value:$,onChange:ae})},le={title:"Components/Form/Datepicker",component:oe,decorators:[re,a=>Z.jsx(a,{})],tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Tekstfelt for dato i formatet `dd.mm.åååå`, med en knapp som åpner nettleserens kalender. Datoen kan skrives med eller uten punktum, og med to- eller firesifret årstall; når feltet mister fokus, vises den som `dd.mm.åååå`. Et tosifret årstall tolkes som et år fra 80 år bakover til 19 år framover (i 2025: 1945–2044). En dato som ikke finnes (f.eks. `33.09.2001`) gir en egen feilmelding. Ugyldig tekst eller dato utenfor `minDate`/`maxDate` gir `onChange(undefined)` og en innebygd feilmelding når feltet mister fokus. `error` fra applikasjonen vises i stedet for den innebygde meldingen."}}},argTypes:{width:{control:"select",options:ne}}},e={label:"Datepicker",description:"Description",value:void 0,onChange:a=>console.log("onChange ",a)},r={args:e},t={args:{...e,description:""}},s={args:{...e,value:new Date}},n={args:{...e,value:new Date,optional:!0}},o={args:{...e,value:new Date,optional:"Spesialtilpasset Verdi"}},i={args:{...e,value:new Date,required:!0}},d={args:{...e,value:new Date,error:"Error message"}},l={args:{...e,label:"Dato fra i dag",description:"Kun framtidige datoer kan velges",minDate:new Date}},c={args:{...e,label:"Dato til i dag",description:"Kun tidligere og dagens dato kan velges",maxDate:new Date}},u={args:{...e,label:"Velg dato innen 2 uker",description:"Du kan velge dato fra i dag og inntil 2 uker frem i tid",minDate:new Date,maxDate:new Date(Date.now()+336*60*60*1e3)}},m={args:{...e,value:new Date,disabled:!0}},p={args:{...e,value:new Date,readOnly:!0}},ce=["Default","WithoutDescription","WithValue","Optional","OptionalText","Required","WithError","WithMinDate","WithMaxDate","WithMinAndMaxDate","Disabled","ReadOnly"];var f,k,v;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: defaultProps
}`,...(v=(k=r.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var w,x,h;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: ''
  }
}`,...(h=(x=t.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var S,b,P;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date()
  }
}`,...(P=(b=s.parameters)==null?void 0:b.docs)==null?void 0:P.source}}};var W,y,E;n.parameters={...n.parameters,docs:{...(W=n.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: true
  }
}`,...(E=(y=n.parameters)==null?void 0:y.docs)==null?void 0:E.source}}};var O,M,V;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(V=(M=o.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var C,j,R;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    required: true
  }
}`,...(R=(j=i.parameters)==null?void 0:j.docs)==null?void 0:R.source}}};var q,K,T;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    error: 'Error message'
  }
}`,...(T=(K=d.parameters)==null?void 0:K.docs)==null?void 0:T.source}}};var A,_,z;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Dato fra i dag',
    description: 'Kun framtidige datoer kan velges',
    minDate: new Date()
  }
}`,...(z=(_=l.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var B,F,U;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    label: 'Dato til i dag',
    description: 'Kun tidligere og dagens dato kan velges',
    maxDate: new Date()
  }
}`,...(U=(F=c.parameters)==null?void 0:F.docs)==null?void 0:U.source}}};var G,H,I;u.parameters={...u.parameters,docs:{...(G=u.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(Y=(X=p.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};export{r as Default,m as Disabled,n as Optional,o as OptionalText,p as ReadOnly,i as Required,d as WithError,c as WithMaxDate,u as WithMinAndMaxDate,l as WithMinDate,s as WithValue,t as WithoutDescription,ce as __namedExportsOrder,le as default};
