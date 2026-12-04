var Te=Object.defineProperty;var c=(e,r)=>Te(e,"name",{value:r,configurable:!0});import{j as t,c as Pe,r as A}from"./iframe-BoThZ4Qd.js";import"./preload-helper-WZGGo0DI.js";function _e(e){const[r,s]=A.useState("light");return A.useEffect(()=>{const a=window.matchMedia("(prefers-color-scheme: dark)"),o=c(()=>{var $,D,H;const C=(H=(D=($=e.current)==null?void 0:$.parentElement)==null?void 0:D.closest("[data-color-scheme]"))==null?void 0:H.getAttribute("data-color-scheme");s(C==="dark"||C!=="light"&&a.matches?"dark":"light")},"update");o();const n=new MutationObserver(o);return n.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-scheme"],subtree:!0}),a.addEventListener("change",o),()=>{n.disconnect(),a.removeEventListener("change",o)}},[e]),r}c(_e,"useAncestorColorScheme");function qe(e,r){return`--ds-color-${e}-${r.replace(/[A-Z]/g,s=>`-${s.toLowerCase()}`)}`}c(qe,"cssVariable");const Be={display:"flex",flexDirection:"column",alignItems:"center",gap:"var(--ds-size-1)",width:"9rem"},Ve={fontFamily:"monospace",fontSize:"var(--ds-font-size-1)",lineHeight:1.3,textAlign:"center",color:"var(--ds-color-neutral-text-default)",wordBreak:"break-word"},Ze={fontFamily:"monospace",fontSize:"var(--ds-font-size-1)",color:"var(--ds-color-neutral-text-subtle)"};function Je({variable:e,hex:r,path:s}){const a={width:"3rem",height:"3rem",borderRadius:"var(--ds-border-radius-md)",background:r,border:"1px solid var(--ds-color-neutral-border-subtle)"};return t.jsxs("div",{style:Be,title:s,children:[t.jsx("div",{style:a}),t.jsx("span",{style:Ve,children:e}),t.jsx("span",{style:Ze,children:r})]})}c(Je,"Swatch");const L=c(({collection:e})=>{const r=A.useRef(null),s=_e(r),a=Pe[s][e];return t.jsx("div",{ref:r,style:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-4)",padding:"var(--ds-size-4)",background:"var(--ds-color-neutral-background-default)"},children:Object.entries(a).map(([o,n])=>t.jsx(Je,{variable:qe(e,o),hex:n,path:`colors.${s}.${e}.${o}`},o))})},"ColorTokens"),Ue={title:"Foundations/Colors",tags:["autodocs"],component:L,args:{collection:"primary"},argTypes:{collection:{options:Object.keys(Pe.light),control:{type:"select"},description:"Color collection to preview."}},parameters:{docs:{description:{component:'All color tokens available in code via `import { colors } from "@kystverket/styrbord-tokens/colors"`. Each swatch shows the CSS variable to use in stylesheets and its resolved hex value; hover a swatch for its path in `colors`. Follows the page\'s light/dark setting.'}}},render:c(e=>t.jsx(L,{...e}),"render")},l={args:{collection:"primary"}},i={args:{collection:"accent"}},d={args:{collection:"neutral"}},m={args:{collection:"extra1"}},p={args:{collection:"extra2"}},u={args:{collection:"success"}},g={args:{collection:"danger"}},h={args:{collection:"info"}},S={args:{collection:"warning"}},v={args:{collection:"focus"}},y={args:{collection:"lyng"}},f={args:{collection:"hav"}},x={args:{collection:"stein"}},b={args:{collection:"gress"}},k={args:{collection:"sol"}},w={args:{collection:"himmel"}},E={args:{collection:"sand"}},j={args:{collection:"fyr"}},F={args:{collection:"dyphav"}},z={args:{collection:"skog"}},Xe=["Primary","Accent","Neutral","Extra1","Extra2","Success","Danger","Info","Warning","Focus","Lyng","Hav","Stein","Gress","Sol","Himmel","Sand","Fyr","Dyphav","Skog"];var O,I,R;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    collection: 'primary'
  }
}`,...(R=(I=l.parameters)==null?void 0:I.docs)==null?void 0:R.source}}};var W,G,M;i.parameters={...i.parameters,docs:{...(W=i.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    collection: 'accent'
  }
}`,...(M=(G=i.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};var P,T,_;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    collection: 'neutral'
  }
}`,...(_=(T=d.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};var q,B,V;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    collection: 'extra1'
  }
}`,...(V=(B=m.parameters)==null?void 0:B.docs)==null?void 0:V.source}}};var Z,J,K;p.parameters={...p.parameters,docs:{...(Z=p.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    collection: 'extra2'
  }
}`,...(K=(J=p.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var N,Q,U;u.parameters={...u.parameters,docs:{...(N=u.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    collection: 'success'
  }
}`,...(U=(Q=u.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var X,Y,ee;g.parameters={...g.parameters,docs:{...(X=g.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    collection: 'danger'
  }
}`,...(ee=(Y=g.parameters)==null?void 0:Y.docs)==null?void 0:ee.source}}};var re,se,oe;h.parameters={...h.parameters,docs:{...(re=h.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    collection: 'info'
  }
}`,...(oe=(se=h.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ae,ce,te;S.parameters={...S.parameters,docs:{...(ae=S.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    collection: 'warning'
  }
}`,...(te=(ce=S.parameters)==null?void 0:ce.docs)==null?void 0:te.source}}};var ne,le,ie;v.parameters={...v.parameters,docs:{...(ne=v.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    collection: 'focus'
  }
}`,...(ie=(le=v.parameters)==null?void 0:le.docs)==null?void 0:ie.source}}};var de,me,pe;y.parameters={...y.parameters,docs:{...(de=y.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    collection: 'lyng'
  }
}`,...(pe=(me=y.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var ue,ge,he;f.parameters={...f.parameters,docs:{...(ue=f.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  args: {
    collection: 'hav'
  }
}`,...(he=(ge=f.parameters)==null?void 0:ge.docs)==null?void 0:he.source}}};var Se,ve,ye;x.parameters={...x.parameters,docs:{...(Se=x.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    collection: 'stein'
  }
}`,...(ye=(ve=x.parameters)==null?void 0:ve.docs)==null?void 0:ye.source}}};var fe,xe,be;b.parameters={...b.parameters,docs:{...(fe=b.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    collection: 'gress'
  }
}`,...(be=(xe=b.parameters)==null?void 0:xe.docs)==null?void 0:be.source}}};var ke,we,Ee;k.parameters={...k.parameters,docs:{...(ke=k.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  args: {
    collection: 'sol'
  }
}`,...(Ee=(we=k.parameters)==null?void 0:we.docs)==null?void 0:Ee.source}}};var je,Fe,ze;w.parameters={...w.parameters,docs:{...(je=w.parameters)==null?void 0:je.docs,source:{originalSource:`{
  args: {
    collection: 'himmel'
  }
}`,...(ze=(Fe=w.parameters)==null?void 0:Fe.docs)==null?void 0:ze.source}}};var Ae,Ce,$e;E.parameters={...E.parameters,docs:{...(Ae=E.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    collection: 'sand'
  }
}`,...($e=(Ce=E.parameters)==null?void 0:Ce.docs)==null?void 0:$e.source}}};var De,He,Le;j.parameters={...j.parameters,docs:{...(De=j.parameters)==null?void 0:De.docs,source:{originalSource:`{
  args: {
    collection: 'fyr'
  }
}`,...(Le=(He=j.parameters)==null?void 0:He.docs)==null?void 0:Le.source}}};var Oe,Ie,Re;F.parameters={...F.parameters,docs:{...(Oe=F.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  args: {
    collection: 'dyphav'
  }
}`,...(Re=(Ie=F.parameters)==null?void 0:Ie.docs)==null?void 0:Re.source}}};var We,Ge,Me;z.parameters={...z.parameters,docs:{...(We=z.parameters)==null?void 0:We.docs,source:{originalSource:`{
  args: {
    collection: 'skog'
  }
}`,...(Me=(Ge=z.parameters)==null?void 0:Ge.docs)==null?void 0:Me.source}}};export{i as Accent,g as Danger,F as Dyphav,m as Extra1,p as Extra2,v as Focus,j as Fyr,b as Gress,f as Hav,w as Himmel,h as Info,y as Lyng,d as Neutral,l as Primary,E as Sand,z as Skog,k as Sol,x as Stein,u as Success,S as Warning,Xe as __namedExportsOrder,Ue as default};
