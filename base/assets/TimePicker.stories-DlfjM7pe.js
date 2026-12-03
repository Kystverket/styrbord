import{S as H,j as $,r as I,a$ as J}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const L=["2xs","xs","sm","md","lg","fit","full"],M=e=>{const[A,B]=I.useState(e.value),G=d=>{var m;B(d),(m=e.onChange)==null||m.call(e,d)};return $.jsx(J,{...e,value:A,onChange:G})},X={title:"Components/Form/TimePicker",component:M,decorators:[H,e=>$.jsx(e,{})],tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Tekstfelt for klokkeslett i formatet `tt:mm`. Klokkeslettet kan skrives med eller uten kolon (punktum og komma blir til kolon); når feltet mister fokus, vises det som `tt:mm`. Knappen åpner nettleserens klokkeslettvelger, og vises bare i nettlesere som har en (Chrome, Edge, Safari). Ugyldig tekst eller klokkeslett utenfor `minTime`/`maxTime` gir `onChange(undefined)` og en innebygd feilmelding når feltet mister fokus. `error` fra applikasjonen vises i stedet for den innebygde meldingen."}}},argTypes:{width:{control:"select",options:L}}},r={label:"TimePicker",description:"Description",value:void 0,width:"full",onChange:e=>console.log("onChange ",e)},a={args:r},s={args:{...r,description:""}},t={args:{...r,value:new Date}},o={args:{...r,value:new Date,optional:!0}},n={args:{...r,value:new Date,optional:"Spesialtilpasset Verdi"}},l={args:{...r,value:new Date,required:!0}},i={args:{...r,value:new Date,error:"Error message"}},c={args:{...r,value:new Date,disabled:!0}},u={args:{...r,value:new Date,readOnly:!0}},Y=["Default","WithoutDescription","WithValue","Optional","OptionalText","Required","WithError","Disabled","ReadOnly"];var p,g,f;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: defaultProps
}`,...(f=(g=a.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var k,v,D;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: ''
  }
}`,...(D=(v=s.parameters)==null?void 0:v.docs)==null?void 0:D.source}}};var w,h,S;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date()
  }
}`,...(S=(h=t.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var P,x,b;o.parameters={...o.parameters,docs:{...(P=o.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: true
  }
}`,...(b=(x=o.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var y,O,T;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(T=(O=n.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var E,C,W;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    required: true
  }
}`,...(W=(C=l.parameters)==null?void 0:C.docs)==null?void 0:W.source}}};var j,R,V;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    error: 'Error message'
  }
}`,...(V=(R=i.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};var q,K,_;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    disabled: true
  }
}`,...(_=(K=c.parameters)==null?void 0:K.docs)==null?void 0:_.source}}};var z,F,U;u.parameters={...u.parameters,docs:{...(z=u.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: new Date(),
    readOnly: true
  }
}`,...(U=(F=u.parameters)==null?void 0:F.docs)==null?void 0:U.source}}};export{a as Default,c as Disabled,o as Optional,n as OptionalText,u as ReadOnly,l as Required,i as WithError,t as WithValue,s as WithoutDescription,Y as __namedExportsOrder,X as default};
