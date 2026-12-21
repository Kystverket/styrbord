import{j as o}from"./index-hqqC2FHu.js";import{r as j}from"./iframe-BM14FK7C.js";/* empty css              */import"./CoordinateDirectionField-D3LRxR-7.js";import"./CoordinateField-CDw6fcxj.js";import"./GeoJsonViewer-Cbh1EQY_.js";import"./GeoJsonEditor-DpGPM_nT.js";import{G as C}from"./MapField-BLlLOE7y.js";import{S as D}from"./useMaplibreMap-njl9qUXA.js";import"./SkipMapLink-CBlfS4-e.js";import"./index-CLmlwFuE.js";import"./preload-helper-Dp1pzeXC.js";const F=e=>{const[n,E]=j.useState(structuredClone(e.data)),S=i=>{E(i),e.onChange(i)};return o.jsxs(o.Fragment,{children:[o.jsx(C,{data:n,onChange:S,annotations:e.annotations,getError:e.getError}),o.jsx("pre",{children:JSON.stringify(n,null,2)})]})},T={title:"Kart/GeoJsonAnnotater",component:F,decorators:[D],tags:["autodocs"],argTypes:{}},a={data:{type:"FeatureCollection",features:[{type:"Feature",properties:{nummer:1,beskrivelse:"Dette er en beskrivelse"},geometry:{type:"Point",coordinates:[10,10]}}]},onChange:()=>console.log("clicked onChange"),annotations:[{name:"beskrivelse",type:"text",label:"Beskrivelse"}]},r={args:a},t={args:{...a,annotations:[{name:"beskrivelse",type:"text"}]}},s={args:{...a,getError:e=>e==="features[0].properties.beskrivelse"?"Beskrivelsen er for kort":null}},U=["Default","WithoutLabel","WithError"];var p,c,l,m,d;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: defaultProps
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source},description:{story:"Feltet heter «Beskrivelse, markering #1» for skjermlesere; bare nummeret vises.",...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.description}}};var u,g,f,k,b;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    annotations: [{
      name: "beskrivelse",
      type: "text"
    }]
  }
}`,...(f=(g=t.parameters)==null?void 0:g.docs)==null?void 0:f.source},description:{story:"Uten `label` heter feltet «Markering #1».",...(b=(k=t.parameters)==null?void 0:k.docs)==null?void 0:b.description}}};var y,x,v,h,B;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    getError: key => key === "features[0].properties.beskrivelse" ? "Beskrivelsen er for kort" : null
  }
}`,...(v=(x=s.parameters)==null?void 0:x.docs)==null?void 0:v.source},description:{story:"Feilen vises under feltet og er koblet til det med `aria-describedby`.",...(B=(h=s.parameters)==null?void 0:h.docs)==null?void 0:B.description}}};export{r as Default,s as WithError,t as WithoutLabel,U as __namedExportsOrder,T as default};
