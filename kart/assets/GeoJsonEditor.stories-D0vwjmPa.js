import{j as e}from"./index-5P8TfTFZ.js";import{r as i}from"./iframe-DbK8O-04.js";import{S as Ee,V as ze,a as Ve,b as Ge,C as Ie}from"./useMaplibreMap-CidQbKjR.js";import{G as s}from"./GeoJsonEditor-BARuI4r0.js";import"./index-CfxtUX8w.js";import"./preload-helper-Dp1pzeXC.js";import"./SkipMapLink-BY6tmzVY.js";const sr={title:"Kart/GeoJsonEditor",component:s,decorators:[Ee],tags:["autodocs","kyv"],parameters:{layout:"padded",docs:{story:{inline:!1,iframeHeight:"600px"}}}},D={type:"FeatureCollection",features:[{type:"Feature",properties:{type:"harbor",name:"Ålesund Havn",capacity:500},geometry:{type:"Polygon",coordinates:[[[6.151401,62.469249],[6.151305,62.468719],[6.152655,62.468677],[6.152711,62.469208],[6.151401,62.469249]]]}},{type:"Feature",properties:{type:"lighthouse",name:"Kråkenes Fyr",height:35},geometry:{type:"Point",coordinates:[4.999,62.032]}},{type:"Feature",properties:{type:"shipping_lane",name:"Hovedled Sør–Nord",traffic:"høy"},geometry:{type:"LineString",coordinates:[[5.3221,60.3913],[6.151,62.469],[10.395,63.43]]}}]},Ke={type:"FeatureCollection",features:[{type:"Feature",properties:{mode:"directional-point",direction:45,name:"MS Nordlys"},geometry:{type:"Point",coordinates:[10.3951,63.4305]}},{type:"Feature",properties:{mode:"directional-point",direction:200,name:"MS Trollfjord"},geometry:{type:"Point",coordinates:[5.3221,60.3913]}}]},d={},l={args:{value:D,fitBounds:!0,showCenterAction:!0}},_e={type:"FeatureCollection",features:[{type:"Feature",properties:{type:"harbor",name:"Havneområde (referanse)"},geometry:{type:"Polygon",coordinates:[[[6.145,62.4715],[6.145,62.4665],[6.16,62.4665],[6.16,62.4715],[6.145,62.4715]]]}}]},Me=()=>{const[r,o]=i.useState({type:"FeatureCollection",features:[]});return e.jsx(s,{value:r,onChange:o,referenceData:_e,fitBounds:!0})},f={render:Me},Ue=()=>{const[r,o]=i.useState({type:"FeatureCollection",features:[]});return e.jsxs("div",{children:[e.jsx(s,{value:r,onChange:o,showCenterAction:!0}),e.jsx("pre",{style:{marginTop:16,padding:12,background:"#f5f5f5",borderRadius:8,fontSize:"0.8rem",maxHeight:280,overflow:"auto"},children:JSON.stringify(r,null,2)})]})},v={render:Ue},c={args:{modes:["point"]}},p={args:{modes:["linestring"]}},u={args:{modes:["polygon"]}},qe=()=>{const[r,o]=i.useState({type:"FeatureCollection",features:[]});return e.jsxs("div",{children:[e.jsx(s,{value:r,onChange:o,modes:["point","linestring","polygon","rectangle"],showCenterAction:!0}),e.jsx("pre",{style:{marginTop:16,padding:12,background:"#f5f5f5",borderRadius:8,fontSize:"0.8rem",maxHeight:280,overflow:"auto"},children:JSON.stringify(r,null,2)})]})},S={render:qe},m={args:{modes:["directional-point"]}},Qe=()=>{const[r,o]=i.useState(Ke);return e.jsxs("div",{children:[e.jsx(s,{value:r,onChange:o,modes:["point","directional-point","linestring","polygon"],fitBounds:!0,showCenterAction:!0}),e.jsx("pre",{style:{marginTop:16,padding:12,background:"#f5f5f5",borderRadius:8,fontSize:"0.8rem",maxHeight:280,overflow:"auto"},children:JSON.stringify(r,null,2)})]})},x={render:Qe},g={args:{value:D,fitBounds:!0,disabled:!0}},Xe=()=>{const[r,o]=i.useState(null),[F,Ae]=i.useState([]);return e.jsxs("div",{children:[e.jsx(s,{value:D,fitBounds:!0,showCenterAction:!0,hoverContent:{harbor:t=>{var a,n;return e.jsxs("div",{children:[e.jsx("strong",{children:(a=t.properties)==null?void 0:a.name}),e.jsxs("div",{children:["Kapasitet: ",(n=t.properties)==null?void 0:n.capacity," båter"]})]})},lighthouse:t=>{var a,n;return e.jsxs("div",{children:[e.jsx("strong",{children:(a=t.properties)==null?void 0:a.name}),e.jsxs("div",{children:["Høyde: ",(n=t.properties)==null?void 0:n.height," m"]})]})},shipping_lane:t=>{var a,n;return e.jsxs("div",{children:[e.jsx("strong",{children:(a=t.properties)==null?void 0:a.name}),e.jsxs("div",{children:["Trafikk: ",(n=t.properties)==null?void 0:n.traffic]})]})}},onHover:t=>{var a;return o(((a=t==null?void 0:t.properties)==null?void 0:a.name)??null)},onSelect:t=>Ae((t==null?void 0:t.map(a=>{var n;return((n=a.properties)==null?void 0:n.name)??"ukjent"}))??[])}),e.jsxs("div",{style:{marginTop:12,padding:10,background:"#f5f5f5",borderRadius:8,fontSize:"0.85rem"},children:[e.jsxs("div",{children:[e.jsx("strong",{children:"Hover:"})," ",r??"–"]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Valgt:"})," ",F.length>0?F.join(", "):"–"]})]})]})},C={render:Xe},y={render:()=>e.jsx(ze,{children:e.jsx(Ve,{children:e.jsx(Ge,{children:e.jsx(Ie,{children:e.jsx(s,{value:D,fitBounds:!0,showCenterAction:!0})})})})})},Ye=()=>{const[r,o]=i.useState({type:"FeatureCollection",features:[]});return e.jsxs("div",{children:[e.jsx(s,{singleFeature:!0,modes:["point"],value:r,onChange:o}),e.jsx("pre",{style:{marginTop:16,padding:12,background:"#f5f5f5",borderRadius:8,fontSize:"0.8rem",maxHeight:180,overflow:"auto"},children:JSON.stringify(r,null,2)})]})},j={render:Ye},Ze=()=>{const[r,o]=i.useState({type:"FeatureCollection",features:[]});return e.jsxs("div",{children:[e.jsx(s,{singleFeature:!0,modes:["directional-point"],value:r,onChange:o}),e.jsx("pre",{style:{marginTop:16,padding:12,background:"#f5f5f5",borderRadius:8,fontSize:"0.8rem",maxHeight:180,overflow:"auto"},children:JSON.stringify(r,null,2)})]})},b={render:Ze},h={args:{singleFeature:!0,modes:["polygon"]}},ir=["Default","WithInitialData","WithReferenceData","Controlled","PointsOnly","LinesOnly","PolygonsOnly","WithRectangle","DirectionalPointsOnly","DirectionalControlled","ReadOnly","WithHoverContent","WithLayerToggle","SingleFeaturePoint","SingleFeatureDirectionalPoint","SingleFeaturePolygon"];var P,w,T,B,O;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:"{}",...(T=(w=d.parameters)==null?void 0:w.docs)==null?void 0:T.source},description:{story:`The default state: an empty map with all drawing tools available.
Use the toolbar to draw points, lines, and polygons.`,...(O=(B=d.parameters)==null?void 0:B.docs)==null?void 0:O.description}}};var H,R,L,k,N;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    value: norwegianCoastData,
    fitBounds: true,
    showCenterAction: true
  }
}`,...(L=(R=l.parameters)==null?void 0:R.docs)==null?void 0:L.source},description:{story:"The editor pre-loaded with a FeatureCollection containing a polygon (Ålesund\nHavn), a point (Kråkenes Fyr) and a linestring (Hovedled Sør–Nord).\n`fitBounds` zooms the map to fit all features on mount.",...(N=(k=l.parameters)==null?void 0:k.docs)==null?void 0:N.description}}};var W,J,A;f.parameters={...f.parameters,docs:{...(W=f.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: ReferenceDataTemplate
}`,...(A=(J=f.parameters)==null?void 0:J.docs)==null?void 0:A.source}}};var E,z,V;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: ControlledTemplate
}`,...(V=(z=v.parameters)==null?void 0:z.docs)==null?void 0:V.source}}};var G,I,K,_,M;c.parameters={...c.parameters,docs:{...(G=c.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    modes: ["point"]
  }
}`,...(K=(I=c.parameters)==null?void 0:I.docs)==null?void 0:K.source},description:{story:"Only the point tool is available in the toolbar.",...(M=(_=c.parameters)==null?void 0:_.docs)==null?void 0:M.description}}};var U,q,Q,X,Y;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    modes: ["linestring"]
  }
}`,...(Q=(q=p.parameters)==null?void 0:q.docs)==null?void 0:Q.source},description:{story:"Only the linestring tool is available in the toolbar.",...(Y=(X=p.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};var Z,$,ee,re,te;u.parameters={...u.parameters,docs:{...(Z=u.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    modes: ["polygon"]
  }
}`,...(ee=($=u.parameters)==null?void 0:$.docs)==null?void 0:ee.source},description:{story:"Only the polygon tool is available in the toolbar.",...(te=(re=u.parameters)==null?void 0:re.docs)==null?void 0:te.description}}};var oe,ae,ne;S.parameters={...S.parameters,docs:{...(oe=S.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: RectangleTemplate
}`,...(ne=(ae=S.parameters)==null?void 0:ae.docs)==null?void 0:ne.source}}};var se,ie,de,le,ce;m.parameters={...m.parameters,docs:{...(se=m.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    modes: ["directional-point"]
  }
}`,...(de=(ie=m.parameters)==null?void 0:ie.docs)==null?void 0:de.source},description:{story:"Only directional-point mode. Each placed point stores a `direction` angle\n(0–360°) that can be used to represent headings, bearings, etc.",...(ce=(le=m.parameters)==null?void 0:le.docs)==null?void 0:ce.description}}};var pe,ue,me;x.parameters={...x.parameters,docs:{...(pe=x.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: DirectionalControlledTemplate
}`,...(me=(ue=x.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};var ge,ye,he,fe,ve;g.parameters={...g.parameters,docs:{...(ge=g.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  args: {
    value: norwegianCoastData,
    fitBounds: true,
    disabled: true
  }
}`,...(he=(ye=g.parameters)==null?void 0:ye.docs)==null?void 0:he.source},description:{story:"`disabled` removes the toolbar and all interaction. Use this to display\nGeoJSON data without allowing any edits.",...(ve=(fe=g.parameters)==null?void 0:fe.docs)==null?void 0:ve.description}}};var Se,xe,Ce;C.parameters={...C.parameters,docs:{...(Se=C.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  render: HoverTemplate
}`,...(Ce=(xe=C.parameters)==null?void 0:xe.docs)==null?void 0:Ce.source}}};var je,be,De,Fe,Pe;y.parameters={...y.parameters,docs:{...(je=y.parameters)==null?void 0:je.docs,source:{originalSource:`{
  render: () => <ViewBoundsProvider>
      <BaseLayersProvider>
        <BuiltInLayersProvider>
          <CustomLayersProvider>
            <GeoJsonEditor value={norwegianCoastData} fitBounds showCenterAction />
          </CustomLayersProvider>
        </BuiltInLayersProvider>
      </BaseLayersProvider>
    </ViewBoundsProvider>
}`,...(De=(be=y.parameters)==null?void 0:be.docs)==null?void 0:De.source},description:{story:"Shows the built-in layer toggle control. Requires the full layer context\nstack (`ViewBoundsProvider`, `BaseLayersProvider`, etc.).",...(Pe=(Fe=y.parameters)==null?void 0:Fe.docs)==null?void 0:Pe.description}}};var we,Te,Be;j.parameters={...j.parameters,docs:{...(we=j.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: SingleFeatureTemplate
}`,...(Be=(Te=j.parameters)==null?void 0:Te.docs)==null?void 0:Be.source}}};var Oe,He,Re;b.parameters={...b.parameters,docs:{...(Oe=b.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  render: SingleDirectionalTemplate
}`,...(Re=(He=b.parameters)==null?void 0:He.docs)==null?void 0:Re.source}}};var Le,ke,Ne,We,Je;h.parameters={...h.parameters,docs:{...(Le=h.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    singleFeature: true,
    modes: ["polygon"]
  }
}`,...(Ne=(ke=h.parameters)==null?void 0:ke.docs)==null?void 0:Ne.source},description:{story:"`singleFeature` with `polygon` mode — only one polygon at a time.",...(Je=(We=h.parameters)==null?void 0:We.docs)==null?void 0:Je.description}}};export{v as Controlled,d as Default,x as DirectionalControlled,m as DirectionalPointsOnly,p as LinesOnly,c as PointsOnly,u as PolygonsOnly,g as ReadOnly,b as SingleFeatureDirectionalPoint,j as SingleFeaturePoint,h as SingleFeaturePolygon,C as WithHoverContent,l as WithInitialData,y as WithLayerToggle,S as WithRectangle,f as WithReferenceData,ir as __namedExportsOrder,sr as default};
