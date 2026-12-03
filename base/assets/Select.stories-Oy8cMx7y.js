import{S as j,aX as w}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const H={title:"Components/Form/Select",component:w,decorators:[j],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/select/overview)"}}}},e={label:"Hmm",onChange:_=>console.log("onChange "+_),value:void 0,placeholder:"Velg en",options:[{label:"Donald Duck",value:"dd"},{label:"Skrue McDuck",value:"smd"},{label:"Gulbrand Gråstein",value:"gg"},{label:"Rikerud",value:"rr"}]},a={args:e},r={args:{...e,value:e.options[1].value}},o={args:{...e,value:void 0,placeholder:void 0}},s={args:{...e,value:e.options[1].value,placeholder:void 0}},t={args:{...e,value:e.options[1].value,optional:!0}},l={args:{...e,value:e.options[1].value,optional:"Spesialtilpasset Verdi"}},n={args:{...e,value:e.options[1].value,required:!0}},u={args:{...e,value:e.options[1].value,disabled:!0}},M=["Default","WithValue","WithoutPlaceholderWithoutValue","WithoutPlaceholderWithValue","Optional","OptionalText","Required","Disabled"];var p,d,c;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: defaultProps
}`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var i,m,v;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value
  }
}`,...(v=(m=r.parameters)==null?void 0:m.docs)==null?void 0:v.source}}};var g,f,h;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: undefined,
    placeholder: undefined
  }
}`,...(h=(f=o.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var P,S,b;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    placeholder: undefined
  }
}`,...(b=(S=s.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var D,W,V;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    optional: true
  }
}`,...(V=(W=t.parameters)==null?void 0:W.docs)==null?void 0:V.source}}};var k,O,q;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(q=(O=l.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};var x,y,C;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    required: true
  }
}`,...(C=(y=n.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var R,T,G;u.parameters={...u.parameters,docs:{...(R=u.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    value: defaultProps.options![1].value,
    disabled: true
  }
}`,...(G=(T=u.parameters)==null?void 0:T.docs)==null?void 0:G.source}}};export{a as Default,u as Disabled,t as Optional,l as OptionalText,n as Required,r as WithValue,s as WithoutPlaceholderWithValue,o as WithoutPlaceholderWithoutValue,M as __namedExportsOrder,H as default};
