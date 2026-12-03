import{S as ae,r as v,j as se,aQ as oe}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const ne=r=>{const[f,h]=v.useState(r.value),re=a=>{var x;h(a),(x=r.onChange)==null||x.call(r,a),console.log("Wrapper onChange",a)};return r.externallyChanging&&v.useEffect(()=>{const a=setInterval(()=>h((f??0)+1),1e3);return()=>clearInterval(a)},[f,r.externallyChanging]),se.jsx(oe,{...r,value:f,onChange:re})},ce={title:"Components/Form/NumberInput",component:ne,decorators:[ae],tags:["autodocs","ds-override"],argTypes:{}},e={onBlur:()=>console.log("onBlur"),onChange:r=>console.log(`onChange value: ${r}`),value:0,label:"This is a label"},s={args:e},o={args:{...e,inputMode:"decimal",suffix:"m"}},n={args:{...e,required:!0}},t={args:{...e,value:null}},l={args:{...e,optional:!0}},c={args:{...e,optional:"Spesialtilpasset verdi"}},u={args:{...e,placeholder:"placeholder",value:void 0}},d={args:{...e,error:"error"}},i={args:{...e,error:!1,readOnly:!0}},g={args:{...e,error:!1,disabled:!0}},p={args:{...e,align:"right",value:123,suffix:"kr"}},m={args:{...e,label:"Value changes every second, wonky behavior is expected",externallyChanging:!0}},ue=["Default","Decimal","Required","NullValue","Optional","OptionalText","WithPlaceholder","WithError","ReadOnly","Disabled","AlignRight","ExternalChanges"];var S,A,y;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: defaultArgs
}`,...(y=(A=s.parameters)==null?void 0:A.docs)==null?void 0:y.source}}};var b,C,O;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    inputMode: 'decimal',
    suffix: 'm'
  }
}`,...(O=(C=o.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};var E,D,R;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    required: true
  }
}`,...(R=(D=n.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};var W,V,k;t.parameters={...t.parameters,docs:{...(W=t.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    value: null
  }
}`,...(k=(V=t.parameters)==null?void 0:V.docs)==null?void 0:k.source}}};var q,I,N;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: true
  }
}`,...(N=(I=l.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var T,j,w;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi'
  }
}`,...(w=(j=c.parameters)==null?void 0:j.docs)==null?void 0:w.source}}};var B,M,P;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    placeholder: 'placeholder',
    value: undefined
  }
}`,...(P=(M=u.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var _,F,Q;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'error'
  }
}`,...(Q=(F=d.parameters)==null?void 0:F.docs)==null?void 0:Q.source}}};var $,z,G;i.parameters={...i.parameters,docs:{...($=i.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    readOnly: true
  }
}`,...(G=(z=i.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var H,J,K;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    disabled: true
  }
}`,...(K=(J=g.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var L,U,X;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    align: 'right',
    value: 123,
    suffix: 'kr'
  }
}`,...(X=(U=p.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};var Y,Z,ee;m.parameters={...m.parameters,docs:{...(Y=m.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    label: 'Value changes every second, wonky behavior is expected',
    externallyChanging: true
  }
}`,...(ee=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};export{p as AlignRight,o as Decimal,s as Default,g as Disabled,m as ExternalChanges,t as NullValue,l as Optional,c as OptionalText,i as ReadOnly,n as Required,d as WithError,u as WithPlaceholder,ue as __namedExportsOrder,ce as default};
