var se=Object.defineProperty;var o=(r,a)=>se(r,"name",{value:a,configurable:!0});import{S as oe,r as S,j as ne,aQ as te}from"./iframe-D43B1CCs.js";import"./preload-helper-WZGGo0DI.js";const le=o(r=>{const[a,x]=S.useState(r.value),ae=o(s=>{var v;x(s),(v=r.onChange)==null||v.call(r,s),console.log("Wrapper onChange",s)},"onChange");return r.externallyChanging&&S.useEffect(()=>{const s=setInterval(()=>x((a??0)+1),1e3);return()=>clearInterval(s)},[a,r.externallyChanging]),ne.jsx(te,{...r,value:a,onChange:ae})},"Wrapper"),ie={title:"Components/Form/NumberInput",component:le,decorators:[oe],tags:["autodocs","ds-override"],argTypes:{}},e={onBlur:o(()=>console.log("onBlur"),"onBlur"),onChange:o(r=>console.log(`onChange value: ${r}`),"onChange"),value:0,label:"This is a label"},n={args:e},t={args:{...e,inputMode:"decimal",suffix:"m"}},l={args:{...e,required:!0}},c={args:{...e,value:null}},u={args:{...e,optional:!0}},d={args:{...e,optional:"Spesialtilpasset verdi"}},i={args:{...e,placeholder:"placeholder",value:void 0}},g={args:{...e,error:"error"}},p={args:{...e,error:!1,readOnly:!0}},m={args:{...e,error:!1,disabled:!0}},f={args:{...e,align:"right",value:123,suffix:"kr"}},h={args:{...e,label:"Value changes every second, wonky behavior is expected",externallyChanging:!0}},ge=["Default","Decimal","Required","NullValue","Optional","OptionalText","WithPlaceholder","WithError","ReadOnly","Disabled","AlignRight","ExternalChanges"];var A,y,b;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: defaultArgs
}`,...(b=(y=n.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var C,O,E;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    inputMode: 'decimal',
    suffix: 'm'
  }
}`,...(E=(O=t.parameters)==null?void 0:O.docs)==null?void 0:E.source}}};var D,R,W;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    required: true
  }
}`,...(W=(R=l.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var V,k,q;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    value: null
  }
}`,...(q=(k=c.parameters)==null?void 0:k.docs)==null?void 0:q.source}}};var I,N,T;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: true
  }
}`,...(T=(N=u.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};var j,w,B;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi'
  }
}`,...(B=(w=d.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var M,P,_;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    placeholder: 'placeholder',
    value: undefined
  }
}`,...(_=(P=i.parameters)==null?void 0:P.docs)==null?void 0:_.source}}};var F,Q,$;g.parameters={...g.parameters,docs:{...(F=g.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'error'
  }
}`,...($=(Q=g.parameters)==null?void 0:Q.docs)==null?void 0:$.source}}};var z,G,H;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    readOnly: true
  }
}`,...(H=(G=p.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var J,K,L;m.parameters={...m.parameters,docs:{...(J=m.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    disabled: true
  }
}`,...(L=(K=m.parameters)==null?void 0:K.docs)==null?void 0:L.source}}};var U,X,Y;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    align: 'right',
    value: 123,
    suffix: 'kr'
  }
}`,...(Y=(X=f.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;h.parameters={...h.parameters,docs:{...(Z=h.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    label: 'Value changes every second, wonky behavior is expected',
    externallyChanging: true
  }
}`,...(re=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};export{f as AlignRight,t as Decimal,n as Default,m as Disabled,h as ExternalChanges,c as NullValue,u as Optional,d as OptionalText,p as ReadOnly,l as Required,g as WithError,i as WithPlaceholder,ge as __namedExportsOrder,ie as default};
