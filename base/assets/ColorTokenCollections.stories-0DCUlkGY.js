var Hr=Object.defineProperty;var e=(r,o)=>Hr(r,"name",{value:o,configurable:!0});import{s as Tr,j as w,b as Ar}from"./iframe-BoThZ4Qd.js";import"./preload-helper-WZGGo0DI.js";const Dr=["--ds-color-background-default","--ds-color-background-tinted","--ds-color-surface-default","--ds-color-surface-tinted","--ds-color-surface-hover","--ds-color-surface-active","--ds-color-border-subtle","--ds-color-border-default","--ds-color-border-strong","--ds-color-text-subtle","--ds-color-text-default","--ds-color-base-default","--ds-color-base-hover","--ds-color-base-active","--ds-color-base-contrast-subtle","--ds-color-base-contrast-default"],Fr=[...Ar.filter(r=>r!=="focus"),...Tr],Or=["dark","light"],a={width:"100%",minHeight:"5.5rem",borderRadius:"var(--ds-border-radius-md)",border:"1px solid var(--ds-color-border-subtle)",padding:"var(--ds-size-3)",display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",fontFamily:"monospace",fontSize:"var(--ds-font-size-2)",lineHeight:1.35,boxSizing:"border-box"};function Pr(r){const o=`var(${r})`;return r.startsWith("--ds-color-background-")||r.startsWith("--ds-color-surface-")?{...a,background:o,color:"var(--ds-color-text-default)",borderColor:"var(--ds-color-border-subtle)"}:r.startsWith("--ds-color-border-")?{...a,background:"var(--ds-color-surface-default)",color:"var(--ds-color-text-default)",borderWidth:"3px",borderColor:o}:r.startsWith("--ds-color-text-")?{...a,background:"var(--ds-color-surface-tinted)",color:o,borderColor:"var(--ds-color-border-subtle)"}:r.startsWith("--ds-color-base-contrast-")?{...a,background:"var(--ds-color-base-default)",color:o,borderColor:"transparent"}:{...a,background:o,color:"var(--ds-color-base-contrast-default)",borderColor:"transparent"}}e(Pr,"getTokenStyle");const W=e(({dataColor:r,dataColorScheme:o})=>w.jsx("div",{"data-color":r,"data-color-scheme":o,style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:"var(--ds-size-3)",padding:"var(--ds-size-3)",background:"var(--ds-color-background-default)"},children:Dr.map(k=>w.jsx("div",{style:Pr(k),children:k},k))}),"ColorTokenCollections"),Lr={title:"Foundations/Color Collections",tags:["autodocs"],component:W,args:{dataColor:"primary"},argTypes:{dataColor:{options:Fr,control:{type:"inline-radio"},description:"Applies data-color to the preview container."},dataColorScheme:{options:Or,control:{type:"inline-radio"},description:"Applies data-color-scheme to the preview container. Unset follows the page."}},parameters:{docs:{description:{component:"Preview of collection color tokens. The `--ds-color-*` aliases resolve to the collection set by `data-color` on an ancestor; each story below shows one collection."}}},render:e(r=>w.jsx(W,{...r}),"render")},s={args:{dataColor:"primary"}},t={args:{dataColor:"accent"}},c={args:{dataColor:"neutral"}},n={args:{dataColor:"extra1"}},d={args:{dataColor:"extra2"}},l={args:{dataColor:"success"}},i={args:{dataColor:"danger"}},p={args:{dataColor:"info"}},u={args:{dataColor:"warning"}},m={args:{dataColor:"lyng"}},g={args:{dataColor:"hav"}},C={args:{dataColor:"stein"}},b={args:{dataColor:"gress"}},f={args:{dataColor:"sol"}},S={args:{dataColor:"himmel"}},v={args:{dataColor:"sand"}},h={args:{dataColor:"fyr"}},y={args:{dataColor:"dyphav"}},x={args:{dataColor:"skog"}},Rr=["Primary","Accent","Neutral","Extra1","Extra2","Success","Danger","Info","Warning","Lyng","Hav","Stein","Gress","Sol","Himmel","Sand","Fyr","Dyphav","Skog"];var E,j,z;s.parameters={...s.parameters,docs:{...(E=s.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    dataColor: 'primary'
  }
}`,...(z=(j=s.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var H,T,A;t.parameters={...t.parameters,docs:{...(H=t.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    dataColor: 'accent'
  }
}`,...(A=(T=t.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var D,F,O;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    dataColor: 'neutral'
  }
}`,...(O=(F=c.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var P,I,N;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    dataColor: 'extra1'
  }
}`,...(N=(I=n.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var G,L,R;d.parameters={...d.parameters,docs:{...(G=d.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    dataColor: 'extra2'
  }
}`,...(R=(L=d.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};var _,K,U;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    dataColor: 'success'
  }
}`,...(U=(K=l.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var $,q,B;i.parameters={...i.parameters,docs:{...($=i.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    dataColor: 'danger'
  }
}`,...(B=(q=i.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var J,M,Q;p.parameters={...p.parameters,docs:{...(J=p.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    dataColor: 'info'
  }
}`,...(Q=(M=p.parameters)==null?void 0:M.docs)==null?void 0:Q.source}}};var V,X,Y;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    dataColor: 'warning'
  }
}`,...(Y=(X=u.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,rr,or;m.parameters={...m.parameters,docs:{...(Z=m.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    dataColor: 'lyng'
  }
}`,...(or=(rr=m.parameters)==null?void 0:rr.docs)==null?void 0:or.source}}};var ar,er,sr;g.parameters={...g.parameters,docs:{...(ar=g.parameters)==null?void 0:ar.docs,source:{originalSource:`{
  args: {
    dataColor: 'hav'
  }
}`,...(sr=(er=g.parameters)==null?void 0:er.docs)==null?void 0:sr.source}}};var tr,cr,nr;C.parameters={...C.parameters,docs:{...(tr=C.parameters)==null?void 0:tr.docs,source:{originalSource:`{
  args: {
    dataColor: 'stein'
  }
}`,...(nr=(cr=C.parameters)==null?void 0:cr.docs)==null?void 0:nr.source}}};var dr,lr,ir;b.parameters={...b.parameters,docs:{...(dr=b.parameters)==null?void 0:dr.docs,source:{originalSource:`{
  args: {
    dataColor: 'gress'
  }
}`,...(ir=(lr=b.parameters)==null?void 0:lr.docs)==null?void 0:ir.source}}};var pr,ur,mr;f.parameters={...f.parameters,docs:{...(pr=f.parameters)==null?void 0:pr.docs,source:{originalSource:`{
  args: {
    dataColor: 'sol'
  }
}`,...(mr=(ur=f.parameters)==null?void 0:ur.docs)==null?void 0:mr.source}}};var gr,Cr,br;S.parameters={...S.parameters,docs:{...(gr=S.parameters)==null?void 0:gr.docs,source:{originalSource:`{
  args: {
    dataColor: 'himmel'
  }
}`,...(br=(Cr=S.parameters)==null?void 0:Cr.docs)==null?void 0:br.source}}};var fr,Sr,vr;v.parameters={...v.parameters,docs:{...(fr=v.parameters)==null?void 0:fr.docs,source:{originalSource:`{
  args: {
    dataColor: 'sand'
  }
}`,...(vr=(Sr=v.parameters)==null?void 0:Sr.docs)==null?void 0:vr.source}}};var hr,yr,xr;h.parameters={...h.parameters,docs:{...(hr=h.parameters)==null?void 0:hr.docs,source:{originalSource:`{
  args: {
    dataColor: 'fyr'
  }
}`,...(xr=(yr=h.parameters)==null?void 0:yr.docs)==null?void 0:xr.source}}};var kr,wr,Wr;y.parameters={...y.parameters,docs:{...(kr=y.parameters)==null?void 0:kr.docs,source:{originalSource:`{
  args: {
    dataColor: 'dyphav'
  }
}`,...(Wr=(wr=y.parameters)==null?void 0:wr.docs)==null?void 0:Wr.source}}};var Er,jr,zr;x.parameters={...x.parameters,docs:{...(Er=x.parameters)==null?void 0:Er.docs,source:{originalSource:`{
  args: {
    dataColor: 'skog'
  }
}`,...(zr=(jr=x.parameters)==null?void 0:jr.docs)==null?void 0:zr.source}}};export{t as Accent,i as Danger,y as Dyphav,n as Extra1,d as Extra2,h as Fyr,b as Gress,g as Hav,S as Himmel,p as Info,m as Lyng,c as Neutral,s as Primary,v as Sand,x as Skog,f as Sol,C as Stein,l as Success,u as Warning,Rr as __namedExportsOrder,Lr as default};
