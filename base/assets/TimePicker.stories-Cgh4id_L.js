var I=Object.defineProperty;var a=(e,m)=>I(e,"name",{value:m,configurable:!0});import{S as J,j as F,r as L,a$ as M}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const N=["2xs","xs","sm","md","lg","fit","full"],Q=a(e=>{const[m,G]=L.useState(e.value),H=a(p=>{var g;G(p),(g=e.onChange)==null||g.call(e,p)},"onChange");return F.jsx(M,{...e,value:m,onChange:H})},"Wrapper"),ee={title:"Komponenter/Skjema/TimePicker",component:Q,decorators:[J,e=>F.jsx(e,{})],tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Tekstfelt for klokkeslett i formatet `tt:mm`. Klokkeslettet kan skrives med eller uten kolon (punktum og komma blir til kolon); når feltet mister fokus, vises det som `tt:mm`. Knappen åpner nettleserens klokkeslettvelger, og vises bare i nettlesere som har en (Chrome, Edge, Safari). Ugyldig tekst eller klokkeslett utenfor `minTime`/`maxTime` gir `onChange(undefined)` og en innebygd feilmelding når feltet mister fokus. `error` fra applikasjonen vises i stedet for den innebygde meldingen."}}},argTypes:{width:{control:"select",options:N}}},r={label:"TimePicker",description:"Description",value:void 0,width:"full",onChange:a(e=>console.log("onChange ",e),"onChange")},s={args:r},t={args:{...r,description:""}},o={args:{...r,value:new Date}},n={args:{...r,value:new Date,optional:!0}},l={args:{...r,value:new Date,optional:"Spesialtilpasset Verdi"}},i={args:{...r,value:new Date,required:!0}},c={args:{...r,value:new Date,error:"Error message"}},u={args:{...r,value:new Date,disabled:!0}},d={args:{...r,value:new Date,readOnly:!0}},re=["Default","WithoutDescription","WithValue","Optional","OptionalText","Required","WithError","Disabled","ReadOnly"];var f,k,v;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: defaultProps
}`,...(v=(k=s.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var D,w,S;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: ''
  }
}`,...(S=(w=t.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var h,P,x;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date()
  }
}`,...(x=(P=o.parameters)==null?void 0:P.docs)==null?void 0:x.source}}};var b,y,O;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: true
  }
}`,...(O=(y=n.parameters)==null?void 0:y.docs)==null?void 0:O.source}}};var T,E,W;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(W=(E=l.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};var j,C,R;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    required: true
  }
}`,...(R=(C=i.parameters)==null?void 0:C.docs)==null?void 0:R.source}}};var V,q,K;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    error: 'Error message'
  }
}`,...(K=(q=c.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};var _,z,U;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    disabled: true
  }
}`,...(U=(z=u.parameters)==null?void 0:z.docs)==null?void 0:U.source}}};var $,A,B;d.parameters={...d.parameters,docs:{...($=d.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    readOnly: true
  }
}`,...(B=(A=d.parameters)==null?void 0:A.docs)==null?void 0:B.source}}};export{s as Default,u as Disabled,n as Optional,l as OptionalText,d as ReadOnly,i as Required,c as WithError,o as WithValue,t as WithoutDescription,re as __namedExportsOrder,ee as default};
