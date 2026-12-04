var M=Object.defineProperty;var g=(d,r)=>M(d,"name",{value:r,configurable:!0});import{S as N,j as p,r as Q,au as U}from"./iframe-BoThZ4Qd.js";import"./preload-helper-WZGGo0DI.js";const X=g(({values:d,...r})=>{const[I,J]=Q.useState(d),K=g(m=>{var k;J(m),(k=r.onChanges)==null||k.call(r,m)},"onChanges");return p.jsx(U,{...r,values:I,onChanges:K})},"Wrapper"),ee={title:"Components/Form/BorderedToggleGroup",component:X,decorators:[N],tags:["autodocs","kyv"],argTypes:{}},e={label:"Title for group",description:"Description for group",values:[{key:"a",label:"Option A",value:!0},{key:"b",label:"Option B",value:!1},{key:"c",label:"Option C",value:!1},{key:"d",label:"Option D",value:!0},{key:"e",label:"Option E",value:!1},{key:"f",label:"Option F",value:!1}]},a={args:e},s={args:{...e,values:[{key:"a",label:"Option A er en lang og rar tekst som burde vært kortere slik at brukeren ikke blir forvirret",value:!1},{key:"b",label:"Option B er også tilsvarende lang og verbos for å si det på godt norsk",value:!0},{key:"c",label:"Option C er kortere",value:!0},{key:"d",label:"Option D er veldig lang også, og nå burde noen fatte seg i korthet",value:!1}]}},o={args:{...e,description:p.jsxs(p.Fragment,{children:["Description containing a ",p.jsx("a",{href:"#",children:"link"})]})}},t={args:{...e,error:"This is an error message"}},n={args:{...e,optional:!0}},l={args:{...e,optional:"Spesialtilpasset Verdi"}},i={args:{...e,required:!0}},u={args:{...e,readonly:!0}},c={args:{...e,disabled:!0}},re=["Default","WithLongOptionText","WithReactElementDescription","WithError","Optional","OptionalText","Required","ReadOnly","Disabled"];var b,f,v;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: defaultProps
}`,...(v=(f=a.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var O,y,x;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    values: [{
      key: 'a',
      label: 'Option A er en lang og rar tekst som burde vært kortere slik at brukeren ikke blir forvirret',
      value: false
    }, {
      key: 'b',
      label: 'Option B er også tilsvarende lang og verbos for å si det på godt norsk',
      value: true
    }, {
      key: 'c',
      label: 'Option C er kortere',
      value: true
    }, {
      key: 'd',
      label: 'Option D er veldig lang også, og nå burde noen fatte seg i korthet',
      value: false
    }]
  }
}`,...(x=(y=s.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var h,E,S;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: <>
        Description containing a <a href="#">link</a>
      </>
  }
}`,...(S=(E=o.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};var D,P,T;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    error: 'This is an error message'
  }
}`,...(T=(P=t.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};var R,W,C;n.parameters={...n.parameters,docs:{...(R=n.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: true
  }
}`,...(C=(W=n.parameters)==null?void 0:W.docs)==null?void 0:C.source}}};var j,B,q;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(q=(B=l.parameters)==null?void 0:B.docs)==null?void 0:q.source}}};var A,F,V;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: true
  }
}`,...(V=(F=i.parameters)==null?void 0:F.docs)==null?void 0:V.source}}};var G,L,_;u.parameters={...u.parameters,docs:{...(G=u.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    readonly: true
  }
}`,...(_=(L=u.parameters)==null?void 0:L.docs)==null?void 0:_.source}}};var w,z,H;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    disabled: true
  }
}`,...(H=(z=c.parameters)==null?void 0:z.docs)==null?void 0:H.source}}};export{a as Default,c as Disabled,n as Optional,l as OptionalText,u as ReadOnly,i as Required,t as WithError,s as WithLongOptionText,o as WithReactElementDescription,re as __namedExportsOrder,ee as default};
