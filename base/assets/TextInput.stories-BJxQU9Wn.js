var Q=Object.defineProperty;var t=(e,N)=>Q(e,"name",{value:N,configurable:!0});import{S as U,aq as s,j as a,d as V}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const ee={title:"Komponenter/Skjema/TextInput",component:s,decorators:[U],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/textfield/overview)"}}}},r={onBlur:t(()=>console.log("onBlur"),"onBlur"),onChange:t(e=>console.log(`onChange value: ${e}`),"onChange"),value:"",label:"This is a label",description:"This is a description"},n={args:r},l={args:{...r,required:!0}},d={args:{...r,optional:!0}},i={args:{...r,optional:"Spesialtilpasset verdi"}},c={args:{...r,placeholder:"placeholder"}},u={args:{...r,error:"error"}},p={args:{...r,disabled:!0}},g={args:{...r,readOnly:!0}},m={args:{...r,loading:!0}},o={render:t(e=>a.jsxs(V,{horizontal:!0,gap:4,align:"start",children:[a.jsx(s,{...e,label:"Optional",optional:!0}),a.jsx(s,{...e,label:"Required",required:!0}),a.jsx(s,{...e,label:"Required with text",required:"Påkrevd"}),a.jsx(s,{...e,label:"Plain"}),a.jsx(s,{...e,label:"Read only",readOnly:!0}),a.jsx(s,{...e,label:"Disabled",disabled:!0})]}),"render"),args:{...r,description:void 0}},re=["Default","Required","Optional","OptionalText","WithPlaceholder","WithError","Disabled","ReadOnly","Loading","LabelSizes"];var b,x,f;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: defaultArgs
}`,...(f=(x=n.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var h,S,y;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    required: true
  }
}`,...(y=(S=l.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var q,O,T;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: true
  }
}`,...(T=(O=d.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var j,v,A;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi'
  }
}`,...(A=(v=i.parameters)==null?void 0:v.docs)==null?void 0:A.source}}};var R,D,k;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    placeholder: 'placeholder'
  }
}`,...(k=(D=c.parameters)==null?void 0:D.docs)==null?void 0:k.source}}};var I,w,P;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'error'
  }
}`,...(P=(w=u.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};var E,z,L;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    disabled: true
  }
}`,...(L=(z=p.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};var W,C,B;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    readOnly: true
  }
}`,...(B=(C=g.parameters)==null?void 0:C.docs)==null?void 0:B.source}}};var F,_,K;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    loading: true
  }
}`,...(K=(_=m.parameters)==null?void 0:_.docs)==null?void 0:K.source}}};var $,G,H,J,M;o.parameters={...o.parameters,docs:{...($=o.parameters)==null?void 0:$.docs,source:{originalSource:`{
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

For obligatoriske felter som ønskes markert med tag, bruker man “warning”-variant.`,...(M=(J=o.parameters)==null?void 0:J.docs)==null?void 0:M.description}}};export{n as Default,p as Disabled,o as LabelSizes,m as Loading,d as Optional,i as OptionalText,g as ReadOnly,l as Required,u as WithError,c as WithPlaceholder,re as __namedExportsOrder,ee as default};
