import{j as c,c as Me,r as z}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";function Pe(e){const[r,s]=z.useState("light");return z.useEffect(()=>{const a=window.matchMedia("(prefers-color-scheme: dark)"),o=()=>{var C,$,D;const A=(D=($=(C=e.current)==null?void 0:C.parentElement)==null?void 0:$.closest("[data-color-scheme]"))==null?void 0:D.getAttribute("data-color-scheme");s(A==="dark"||A!=="light"&&a.matches?"dark":"light")};o();const t=new MutationObserver(o);return t.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-scheme"],subtree:!0}),a.addEventListener("change",o),()=>{t.disconnect(),a.removeEventListener("change",o)}},[e]),r}function Te(e,r){return`--ds-color-${e}-${r.replace(/[A-Z]/g,s=>`-${s.toLowerCase()}`)}`}const _e={display:"flex",flexDirection:"column",alignItems:"center",gap:"var(--ds-size-1)",width:"9rem"},qe={fontFamily:"monospace",fontSize:"var(--ds-font-size-1)",lineHeight:1.3,textAlign:"center",color:"var(--ds-color-neutral-text-default)",wordBreak:"break-word"},Be={fontFamily:"monospace",fontSize:"var(--ds-font-size-1)",color:"var(--ds-color-neutral-text-subtle)"};function Ve({variable:e,hex:r,path:s}){const a={width:"3rem",height:"3rem",borderRadius:"var(--ds-border-radius-md)",background:r,border:"1px solid var(--ds-color-neutral-border-subtle)"};return c.jsxs("div",{style:_e,title:s,children:[c.jsx("div",{style:a}),c.jsx("span",{style:qe,children:e}),c.jsx("span",{style:Be,children:r})]})}const H=({collection:e})=>{const r=z.useRef(null),s=Pe(r),a=Me[s][e];return c.jsx("div",{ref:r,style:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-4)",padding:"var(--ds-size-4)",background:"var(--ds-color-neutral-background-default)"},children:Object.entries(a).map(([o,t])=>c.jsx(Ve,{variable:Te(e,o),hex:t,path:`colors.${s}.${e}.${o}`},o))})},Ke={title:"Foundations/Colors",tags:["autodocs"],component:H,args:{collection:"primary"},argTypes:{collection:{options:Object.keys(Me.light),control:{type:"select"},description:"Color collection to preview."}},parameters:{docs:{description:{component:'All color tokens available in code via `import { colors } from "@kystverket/styrbord-tokens/colors"`. Each swatch shows the CSS variable to use in stylesheets and its resolved hex value; hover a swatch for its path in `colors`. Follows the page\'s light/dark setting.'}}},render:e=>c.jsx(H,{...e})},n={args:{collection:"primary"}},l={args:{collection:"accent"}},i={args:{collection:"neutral"}},d={args:{collection:"extra1"}},m={args:{collection:"extra2"}},p={args:{collection:"success"}},u={args:{collection:"danger"}},g={args:{collection:"info"}},h={args:{collection:"warning"}},S={args:{collection:"focus"}},v={args:{collection:"lyng"}},y={args:{collection:"hav"}},f={args:{collection:"stein"}},x={args:{collection:"gress"}},b={args:{collection:"sol"}},k={args:{collection:"himmel"}},w={args:{collection:"sand"}},E={args:{collection:"fyr"}},j={args:{collection:"dyphav"}},F={args:{collection:"skog"}},Ne=["Primary","Accent","Neutral","Extra1","Extra2","Success","Danger","Info","Warning","Focus","Lyng","Hav","Stein","Gress","Sol","Himmel","Sand","Fyr","Dyphav","Skog"];var L,O,I;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    collection: 'primary'
  }
}`,...(I=(O=n.parameters)==null?void 0:O.docs)==null?void 0:I.source}}};var R,W,G;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    collection: 'accent'
  }
}`,...(G=(W=l.parameters)==null?void 0:W.docs)==null?void 0:G.source}}};var M,P,T;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    collection: 'neutral'
  }
}`,...(T=(P=i.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};var _,q,B;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    collection: 'extra1'
  }
}`,...(B=(q=d.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var V,Z,J;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    collection: 'extra2'
  }
}`,...(J=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:J.source}}};var K,N,Q;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    collection: 'success'
  }
}`,...(Q=(N=p.parameters)==null?void 0:N.docs)==null?void 0:Q.source}}};var U,X,Y;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    collection: 'danger'
  }
}`,...(Y=(X=u.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var ee,re,se;g.parameters={...g.parameters,docs:{...(ee=g.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    collection: 'info'
  }
}`,...(se=(re=g.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var oe,ae,ce;h.parameters={...h.parameters,docs:{...(oe=h.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    collection: 'warning'
  }
}`,...(ce=(ae=h.parameters)==null?void 0:ae.docs)==null?void 0:ce.source}}};var te,ne,le;S.parameters={...S.parameters,docs:{...(te=S.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    collection: 'focus'
  }
}`,...(le=(ne=S.parameters)==null?void 0:ne.docs)==null?void 0:le.source}}};var ie,de,me;v.parameters={...v.parameters,docs:{...(ie=v.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    collection: 'lyng'
  }
}`,...(me=(de=v.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var pe,ue,ge;y.parameters={...y.parameters,docs:{...(pe=y.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  args: {
    collection: 'hav'
  }
}`,...(ge=(ue=y.parameters)==null?void 0:ue.docs)==null?void 0:ge.source}}};var he,Se,ve;f.parameters={...f.parameters,docs:{...(he=f.parameters)==null?void 0:he.docs,source:{originalSource:`{
  args: {
    collection: 'stein'
  }
}`,...(ve=(Se=f.parameters)==null?void 0:Se.docs)==null?void 0:ve.source}}};var ye,fe,xe;x.parameters={...x.parameters,docs:{...(ye=x.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    collection: 'gress'
  }
}`,...(xe=(fe=x.parameters)==null?void 0:fe.docs)==null?void 0:xe.source}}};var be,ke,we;b.parameters={...b.parameters,docs:{...(be=b.parameters)==null?void 0:be.docs,source:{originalSource:`{
  args: {
    collection: 'sol'
  }
}`,...(we=(ke=b.parameters)==null?void 0:ke.docs)==null?void 0:we.source}}};var Ee,je,Fe;k.parameters={...k.parameters,docs:{...(Ee=k.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  args: {
    collection: 'himmel'
  }
}`,...(Fe=(je=k.parameters)==null?void 0:je.docs)==null?void 0:Fe.source}}};var ze,Ae,Ce;w.parameters={...w.parameters,docs:{...(ze=w.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    collection: 'sand'
  }
}`,...(Ce=(Ae=w.parameters)==null?void 0:Ae.docs)==null?void 0:Ce.source}}};var $e,De,He;E.parameters={...E.parameters,docs:{...($e=E.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  args: {
    collection: 'fyr'
  }
}`,...(He=(De=E.parameters)==null?void 0:De.docs)==null?void 0:He.source}}};var Le,Oe,Ie;j.parameters={...j.parameters,docs:{...(Le=j.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    collection: 'dyphav'
  }
}`,...(Ie=(Oe=j.parameters)==null?void 0:Oe.docs)==null?void 0:Ie.source}}};var Re,We,Ge;F.parameters={...F.parameters,docs:{...(Re=F.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    collection: 'skog'
  }
}`,...(Ge=(We=F.parameters)==null?void 0:We.docs)==null?void 0:Ge.source}}};export{l as Accent,u as Danger,j as Dyphav,d as Extra1,m as Extra2,S as Focus,E as Fyr,x as Gress,y as Hav,k as Himmel,g as Info,v as Lyng,i as Neutral,n as Primary,w as Sand,F as Skog,b as Sol,f as Stein,p as Success,h as Warning,Ne as __namedExportsOrder,Ke as default};
