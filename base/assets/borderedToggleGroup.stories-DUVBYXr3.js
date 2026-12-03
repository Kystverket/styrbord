import{S as K,j as p,r as M,au as N}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const Q=({values:z,...r})=>{const[H,I]=M.useState(z),J=d=>{var g;I(d),(g=r.onChanges)==null||g.call(r,d)};return p.jsx(N,{...r,values:H,onChanges:J})},Y={title:"Components/Form/BorderedToggleGroup",component:Q,decorators:[K],tags:["autodocs","kyv"],argTypes:{}},e={label:"Title for group",description:"Description for group",values:[{key:"a",label:"Option A",value:!0},{key:"b",label:"Option B",value:!1},{key:"c",label:"Option C",value:!1},{key:"d",label:"Option D",value:!0},{key:"e",label:"Option E",value:!1},{key:"f",label:"Option F",value:!1}]},a={args:e},s={args:{...e,values:[{key:"a",label:"Option A er en lang og rar tekst som burde vært kortere slik at brukeren ikke blir forvirret",value:!1},{key:"b",label:"Option B er også tilsvarende lang og verbos for å si det på godt norsk",value:!0},{key:"c",label:"Option C er kortere",value:!0},{key:"d",label:"Option D er veldig lang også, og nå burde noen fatte seg i korthet",value:!1}]}},o={args:{...e,description:p.jsxs(p.Fragment,{children:["Description containing a ",p.jsx("a",{href:"#",children:"link"})]})}},t={args:{...e,error:"This is an error message"}},n={args:{...e,optional:!0}},l={args:{...e,optional:"Spesialtilpasset Verdi"}},i={args:{...e,required:!0}},u={args:{...e,readonly:!0}},c={args:{...e,disabled:!0}},Z=["Default","WithLongOptionText","WithReactElementDescription","WithError","Optional","OptionalText","Required","ReadOnly","Disabled"];var m,k,b;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: defaultProps
}`,...(b=(k=a.parameters)==null?void 0:k.docs)==null?void 0:b.source}}};var f,v,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(O=(v=s.parameters)==null?void 0:v.docs)==null?void 0:O.source}}};var y,x,h;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: <>
        Description containing a <a href="#">link</a>
      </>
  }
}`,...(h=(x=o.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var E,S,D;t.parameters={...t.parameters,docs:{...(E=t.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    error: 'This is an error message'
  }
}`,...(D=(S=t.parameters)==null?void 0:S.docs)==null?void 0:D.source}}};var P,T,R;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: true
  }
}`,...(R=(T=n.parameters)==null?void 0:T.docs)==null?void 0:R.source}}};var W,C,j;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: 'Spesialtilpasset Verdi'
  }
}`,...(j=(C=l.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};var B,q,A;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: true
  }
}`,...(A=(q=i.parameters)==null?void 0:q.docs)==null?void 0:A.source}}};var F,V,G;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    readonly: true
  }
}`,...(G=(V=u.parameters)==null?void 0:V.docs)==null?void 0:G.source}}};var L,_,w;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    disabled: true
  }
}`,...(w=(_=c.parameters)==null?void 0:_.docs)==null?void 0:w.source}}};export{a as Default,c as Disabled,n as Optional,l as OptionalText,u as ReadOnly,i as Required,t as WithError,s as WithLongOptionText,o as WithReactElementDescription,Z as __namedExportsOrder,Y as default};
