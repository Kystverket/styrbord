import{j as e}from"./index-DQm3mT9l.js";import{r as S}from"./iframe-CbDEsoAx.js";import{S as V}from"./useMaplibreMap-C1Yh5UMY.js";import{C as l}from"./CoordinateDirectionField-DIa96ujK.js";import"./index-CVQwbJ2n.js";import"./preload-helper-Dp1pzeXC.js";import"./GeoJsonEditor-BW0boTqz.js";import"./SkipMapLink-CAxxeQL_.js";const _={title:"Kart/CoordinateDirectionField",component:l,decorators:[V],tags:["autodocs","kyv"],parameters:{layout:"padded",docs:{story:{inline:!1,iframeHeight:"600px"}}}},d=r=>{const{initialValue:i,...j}=r,[P,D]=S.useState(i);return e.jsx(l,{value:P,onChange:D,...j})},s=()=>{},n={args:{value:void 0,onChange:s},render:()=>e.jsx(d,{label:"Plassering og retning"})},E=()=>{const[r,i]=S.useState({type:"Feature",geometry:{type:"Point",coordinates:[10.3951,63.4305]},properties:{direction:45}});return e.jsxs("div",{style:{maxWidth:700},children:[e.jsx(l,{label:"Skiltplassering",value:r,onChange:i}),e.jsx("pre",{style:{marginTop:16,fontSize:12,background:"#f5f5f5",padding:12,borderRadius:4},children:JSON.stringify(r,null,2)})]})},o={args:{value:void 0,onChange:s},render:()=>e.jsx(E,{})},a={args:{value:void 0,onChange:s},render:()=>e.jsx(d,{label:"Plassering og retning",error:"Koordinat er påkrevd"})},t={args:{value:void 0,onChange:s},render:()=>e.jsx(d,{label:"Plassering og retning",initialValue:{type:"Feature",geometry:{type:"Point",coordinates:[10.3951,63.4305]},properties:{direction:45}},disabled:!0})},z=["Default","WithInitialValue","WithError","Disabled"];var p,c,g;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <Controlled label="Plassering og retning" />
}`,...(g=(c=n.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};var u,m,C;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <ControlledTemplate />
}`,...(C=(m=o.parameters)==null?void 0:m.docs)==null?void 0:C.source}}};var f,h,v;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <Controlled label="Plassering og retning" error="Koordinat er påkrevd" />
}`,...(v=(h=a.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var x,y,b;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    value: undefined,
    onChange: noop
  },
  render: () => <Controlled label="Plassering og retning" initialValue={{
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [10.3951, 63.4305]
    },
    properties: {
      direction: 45
    }
  }} disabled />
}`,...(b=(y=t.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};export{n as Default,t as Disabled,a as WithError,o as WithInitialValue,z as __namedExportsOrder,_ as default};
