var J=Object.defineProperty;var s=(e,m)=>J(e,"name",{value:m,configurable:!0});import{S as M,a_ as G,r as N,j as Q}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const Y={title:"Komponenter/Skjema/TextArea",component:G,decorators:[M],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/textarea/overview)"}}}},r={onBlur:s(()=>console.log("onBlur"),"onBlur"),onChange:s(e=>console.log(`onChange value: ${e}`),"onChange"),value:"",label:"This is a label"},a=s(e=>{const[m,H]=N.useState(e.value??"");return Q.jsx(G,{...e,value:m,onChange:s(g=>{var h;H(g),(h=e.onChange)==null||h.call(e,g)},"onChange")})},"renderInteractive"),n={args:{...r,description:"this is a description"},render:a},t={args:{...r,required:!0},render:a},o={args:{...r,optional:!0},render:a},d={args:{...r,optional:"Spesialtilpasset verdi"},render:a},c={args:{...r,placeholder:"placeholder"},render:a},i={args:{...r,error:"error"},render:a},l={args:{...r,error:!1,readOnly:!0},render:a},p={args:{...r,error:!1,disabled:!0},render:a},u={args:{...r,maxLength:500},render:a},Z=["Default","Required","Optional","OptionalText","WithPlaceholder","WithError","ReadOnly","Disabled","WithCounter"];var f,v,S;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    description: 'this is a description'
  },
  render: renderInteractive
}`,...(S=(v=n.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var x,A,I;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    required: true
  },
  render: renderInteractive
}`,...(I=(A=t.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var O,y,b;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: true
  },
  render: renderInteractive
}`,...(b=(y=o.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var D,C,T;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi'
  },
  render: renderInteractive
}`,...(T=(C=d.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var W,j,E;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    placeholder: 'placeholder'
  },
  render: renderInteractive
}`,...(E=(j=c.parameters)==null?void 0:j.docs)==null?void 0:E.source}}};var R,q,_;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'error'
  },
  render: renderInteractive
}`,...(_=(q=i.parameters)==null?void 0:q.docs)==null?void 0:_.source}}};var k,B,L;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    readOnly: true
  },
  render: renderInteractive
}`,...(L=(B=l.parameters)==null?void 0:B.docs)==null?void 0:L.source}}};var P,w,K;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    disabled: true
  },
  render: renderInteractive
}`,...(K=(w=p.parameters)==null?void 0:w.docs)==null?void 0:K.source}}};var $,z,F;u.parameters={...u.parameters,docs:{...($=u.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    maxLength: 500
  },
  render: renderInteractive
}`,...(F=(z=u.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};export{n as Default,p as Disabled,o as Optional,d as OptionalText,l as ReadOnly,t as Required,u as WithCounter,i as WithError,c as WithPlaceholder,Z as __namedExportsOrder,Y as default};
