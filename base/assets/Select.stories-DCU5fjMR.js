var E=Object.defineProperty;var d=(p,w)=>E(p,"name",{value:w,configurable:!0});import{S as H,aX as K}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const A={title:"Komponenter/Skjema/Select",component:K,decorators:[H],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/select/overview)"}}}},e={label:"Hmm",onChange:d(p=>console.log("onChange "+p),"onChange"),value:void 0,placeholder:"Velg en",options:[{label:"Donald Duck",value:"dd"},{label:"Skrue McDuck",value:"smd"},{label:"Gulbrand Gråstein",value:"gg"},{label:"Rikerud",value:"rr"}]},a={args:e},r={args:{...e,value:e.options[1].value}},o={args:{...e,value:void 0,placeholder:void 0}},s={args:{...e,value:e.options[1].value,placeholder:void 0}},t={args:{...e,value:e.options[1].value,optional:!0}},l={args:{...e,value:e.options[1].value,optional:"Spesialtilpasset Verdi"}},n={args:{...e,value:e.options[1].value,required:!0}},u={args:{...e,value:e.options[1].value,disabled:!0}},B=["Default","WithValue","WithoutPlaceholderWithoutValue","WithoutPlaceholderWithValue","Optional","OptionalText","Required","Disabled"];var c,i,m;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: defaultProps
}`,...(m=(i=a.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var v,g,f;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value
  }
}`,...(f=(g=r.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var h,P,S;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: undefined,
    placeholder: undefined
  }
}`,...(S=(P=o.parameters)==null?void 0:P.docs)==null?void 0:S.source}}};var b,D,W;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    placeholder: undefined
  }
}`,...(W=(D=s.parameters)==null?void 0:D.docs)==null?void 0:W.source}}};var V,k,O;t.parameters={...t.parameters,docs:{...(V=t.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    optional: true
  }
}`,...(O=(k=t.parameters)==null?void 0:k.docs)==null?void 0:O.source}}};var q,x,y;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(y=(x=l.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var R,T,j;n.parameters={...n.parameters,docs:{...(R=n.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    required: true
  }
}`,...(j=(T=n.parameters)==null?void 0:T.docs)==null?void 0:j.source}}};var C,G,_;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    disabled: true
  }
}`,...(_=(G=u.parameters)==null?void 0:G.docs)==null?void 0:_.source}}};export{a as Default,u as Disabled,t as Optional,l as OptionalText,n as Required,r as WithValue,s as WithoutPlaceholderWithValue,o as WithoutPlaceholderWithoutValue,B as __namedExportsOrder,A as default};
