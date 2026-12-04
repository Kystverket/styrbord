import{j as e}from"./index-Chul-WDa.js";import{r as E}from"./iframe-CC9gfnVw.js";import{S as T}from"./useMaplibreMap-BCCXhqLv.js";import{C as p}from"./CoordinateField-BKqNvTZm.js";import"./index-CmAMW8oc.js";import"./preload-helper-Dp1pzeXC.js";import"./GeoJsonEditor-CKlbEfNx.js";import"./SkipMapLink-BXyKtAXr.js";const z={title:"Kart/CoordinateField",component:p,decorators:[T],tags:["autodocs","kyv"],parameters:{layout:"padded",docs:{story:{inline:!1,iframeHeight:"600px"}}}},l=a=>{const{initialValue:d,...k}=a,[D,F]=E.useState(d);return e.jsx(p,{value:D,onChange:F,...k})},r=()=>{},n={args:{value:void 0,onChange:r},render:()=>e.jsx(l,{label:"Plassering"})},W=()=>{const[a,d]=E.useState({type:"Feature",geometry:{type:"Point",coordinates:[10.3951,63.4305]}});return e.jsxs("div",{style:{maxWidth:700},children:[e.jsx(p,{label:"Skiltplassering",value:a,onChange:d,showCenterAction:!0}),e.jsx("pre",{style:{marginTop:16,fontSize:12,background:"#f5f5f5",padding:12,borderRadius:4},children:JSON.stringify(a,null,2)})]})},o={args:{value:void 0,onChange:r},render:()=>e.jsx(W,{})},s={args:{value:void 0,onChange:r},render:()=>e.jsx(l,{label:"Plassering",error:"Koordinat er påkrevd"})},t={args:{value:void 0,onChange:r},render:()=>e.jsx(l,{height:"1600px"}),parameters:{docs:{story:{iframeHeight:"1750px"}}}},i={args:{value:void 0,onChange:r},render:()=>e.jsx(l,{label:"Plassering",initialValue:{type:"Feature",geometry:{type:"Point",coordinates:[10.3951,63.4305]}},disabled:!0})},A=["Default","WithInitialValue","WithError","TallMap","Disabled"];var c,u,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <Controlled label="Plassering" />
}`,...(m=(u=n.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var g,h,C;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <ControlledTemplate />
}`,...(C=(h=o.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};var f,v,x;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <Controlled label="Plassering" error="Koordinat er påkrevd" />
}`,...(x=(v=s.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var y,b,S;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <Controlled height="1600px" />,
  parameters: {
    docs: {
      story: {
        iframeHeight: "1750px"
      }
    }
  }
}`,...(S=(b=t.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var j,P,V;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <Controlled label="Plassering" initialValue={{
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [10.3951, 63.4305]
    }
  }} disabled />
}`,...(V=(P=i.parameters)==null?void 0:P.docs)==null?void 0:V.source}}};export{n as Default,i as Disabled,t as TallMap,s as WithError,o as WithInitialValue,A as __namedExportsOrder,z as default};
