import{S as M,aq as s,j as a,d as N}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const V={title:"Components/Form/TextInput",component:s,decorators:[M],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/textfield/overview)"}}}},e={onBlur:()=>console.log("onBlur"),onChange:r=>console.log(`onChange value: ${r}`),value:"",label:"This is a label",description:"This is a description"},t={args:e},n={args:{...e,required:!0}},l={args:{...e,optional:!0}},d={args:{...e,optional:"Spesialtilpasset verdi"}},i={args:{...e,placeholder:"placeholder"}},c={args:{...e,error:"error"}},u={args:{...e,disabled:!0}},p={args:{...e,readOnly:!0}},g={args:{...e,loading:!0}},o={render:r=>a.jsxs(N,{horizontal:!0,gap:4,align:"start",children:[a.jsx(s,{...r,label:"Optional",optional:!0}),a.jsx(s,{...r,label:"Required",required:!0}),a.jsx(s,{...r,label:"Required with text",required:"Påkrevd"}),a.jsx(s,{...r,label:"Plain"}),a.jsx(s,{...r,label:"Read only",readOnly:!0}),a.jsx(s,{...r,label:"Disabled",disabled:!0})]}),args:{...e,description:void 0}},X=["Default","Required","Optional","OptionalText","WithPlaceholder","WithError","Disabled","ReadOnly","Loading","LabelSizes"];var m,b,x;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: defaultArgs
}`,...(x=(b=t.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var f,h,S;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    required: true
  }
}`,...(S=(h=n.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var y,q,O;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: true
  }
}`,...(O=(q=l.parameters)==null?void 0:q.docs)==null?void 0:O.source}}};var T,v,A;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi'
  }
}`,...(A=(v=d.parameters)==null?void 0:v.docs)==null?void 0:A.source}}};var R,j,D;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    placeholder: 'placeholder'
  }
}`,...(D=(j=i.parameters)==null?void 0:j.docs)==null?void 0:D.source}}};var I,k,w;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'error'
  }
}`,...(w=(k=c.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var P,E,z;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    disabled: true
  }
}`,...(z=(E=u.parameters)==null?void 0:E.docs)==null?void 0:z.source}}};var C,L,W;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    readOnly: true
  }
}`,...(W=(L=p.parameters)==null?void 0:L.docs)==null?void 0:W.source}}};var F,B,_;g.parameters={...g.parameters,docs:{...(F=g.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    loading: true
  }
}`,...(_=(B=g.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};var $,G,H,J,K;o.parameters={...o.parameters,docs:{...($=o.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: args => <Surface horizontal gap={4} align="start">
      <TextInput {...args} label="Optional" optional />
      <TextInput {...args} label="Required" required />
      <TextInput {...args} label="Required with text" required="Påkrevd" />
      <TextInput {...args} label="Plain" />
      <TextInput {...args} label="Read only" readOnly />
      <TextInput {...args} label="Disabled" disabled />
    </Surface>,
  args: {
    ...defaultArgs,
    description: undefined
  }
}`,...(H=(G=o.parameters)==null?void 0:G.docs)==null?void 0:H.source},description:{story:`Optional, required and plain side by side, top-aligned, so any height difference in the label row shows.

For obligatoriske felter som ønskes markert med tag, bruker man “warning”-variant.`,...(K=(J=o.parameters)==null?void 0:J.docs)==null?void 0:K.description}}};export{t as Default,u as Disabled,o as LabelSizes,g as Loading,l as Optional,d as OptionalText,p as ReadOnly,n as Required,c as WithError,i as WithPlaceholder,X as __namedExportsOrder,V as default};
