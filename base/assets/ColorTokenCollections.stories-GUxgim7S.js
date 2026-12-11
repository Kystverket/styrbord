var Hr=Object.defineProperty;var e=(r,a)=>Hr(r,"name",{value:a,configurable:!0});import{s as Ar,j as W,b as Fr}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const Tr=["--ds-color-background-default","--ds-color-background-tinted","--ds-color-surface-default","--ds-color-surface-tinted","--ds-color-surface-hover","--ds-color-surface-active","--ds-color-border-subtle","--ds-color-border-default","--ds-color-border-strong","--ds-color-text-subtle","--ds-color-text-default","--ds-color-base-default","--ds-color-base-hover","--ds-color-base-active","--ds-color-base-contrast-subtle","--ds-color-base-contrast-default"],Dr=[...Fr.filter(r=>r!=="focus"),...Ar],Or=["dark","light"],o={width:"100%",minHeight:"5.5rem",borderRadius:"var(--ds-border-radius-md)",border:"1px solid var(--ds-color-border-subtle)",padding:"var(--ds-size-3)",display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",fontFamily:"monospace",fontSize:"var(--ds-font-size-2)",lineHeight:1.35,boxSizing:"border-box"};function Gr(r){const a=`var(${r})`;return r.startsWith("--ds-color-background-")||r.startsWith("--ds-color-surface-")?{...o,background:a,color:"var(--ds-color-text-default)",borderColor:"var(--ds-color-border-subtle)"}:r.startsWith("--ds-color-border-")?{...o,background:"var(--ds-color-surface-default)",color:"var(--ds-color-text-default)",borderWidth:"3px",borderColor:a}:r.startsWith("--ds-color-text-")?{...o,background:"var(--ds-color-surface-tinted)",color:a,borderColor:"var(--ds-color-border-subtle)"}:r.startsWith("--ds-color-base-contrast-")?{...o,background:"var(--ds-color-base-default)",color:a,borderColor:"transparent"}:{...o,background:a,color:"var(--ds-color-base-contrast-default)",borderColor:"transparent"}}e(Gr,"getTokenStyle");const E=e(({dataColor:r,dataColorScheme:a})=>W.jsx("div",{"data-color":r,"data-color-scheme":a,style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:"var(--ds-size-3)",padding:"var(--ds-size-3)",background:"var(--ds-color-background-default)"},children:Tr.map(k=>W.jsx("div",{style:Gr(k),children:k},k))}),"ColorTokenCollections"),Lr={title:"Grunnleggende/Fargesamlinger",tags:["autodocs"],component:E,args:{dataColor:"primary"},argTypes:{dataColor:{options:Dr,control:{type:"inline-radio"},description:"Applies data-color to the preview container."},dataColorScheme:{options:Or,control:{type:"inline-radio"},description:"Applies data-color-scheme to the preview container. Unset follows the page."}},parameters:{docs:{description:{component:"Fargetokens for hver fargesamling. `--ds-color-*`-aliasene gir fargene fra samlingen som er satt med `data-color` på et overordnet element; hvert eksempel under viser én samling."}}},render:e(r=>W.jsx(E,{...r}),"render")},s={args:{dataColor:"primary"}},t={args:{dataColor:"accent"}},c={args:{dataColor:"neutral"}},n={args:{dataColor:"extra1"}},d={args:{dataColor:"extra2"}},l={args:{dataColor:"success"}},i={args:{dataColor:"danger"}},p={args:{dataColor:"info"}},m={args:{dataColor:"warning"}},u={args:{dataColor:"lyng"}},g={args:{dataColor:"hav"}},C={args:{dataColor:"stein"}},b={args:{dataColor:"gress"}},f={args:{dataColor:"sol"}},v={args:{dataColor:"himmel"}},S={args:{dataColor:"sand"}},h={args:{dataColor:"fyr"}},y={args:{dataColor:"dyphav"}},x={args:{dataColor:"skog"}},Rr=["Primary","Accent","Neutral","Extra1","Extra2","Success","Danger","Info","Warning","Lyng","Hav","Stein","Gress","Sol","Himmel","Sand","Fyr","Dyphav","Skog"];var j,w,z;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    dataColor: 'primary'
  }
}`,...(z=(w=s.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};var H,A,F;t.parameters={...t.parameters,docs:{...(H=t.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    dataColor: 'accent'
  }
}`,...(F=(A=t.parameters)==null?void 0:A.docs)==null?void 0:F.source}}};var T,D,O;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    dataColor: 'neutral'
  }
}`,...(O=(D=c.parameters)==null?void 0:D.docs)==null?void 0:O.source}}};var G,I,N;n.parameters={...n.parameters,docs:{...(G=n.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    dataColor: 'extra1'
  }
}`,...(N=(I=n.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var P,L,R;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(Q=(M=p.parameters)==null?void 0:M.docs)==null?void 0:Q.source}}};var V,X,Y;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    dataColor: 'warning'
  }
}`,...(Y=(X=m.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,rr,ar;u.parameters={...u.parameters,docs:{...(Z=u.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    dataColor: 'lyng'
  }
}`,...(ar=(rr=u.parameters)==null?void 0:rr.docs)==null?void 0:ar.source}}};var or,er,sr;g.parameters={...g.parameters,docs:{...(or=g.parameters)==null?void 0:or.docs,source:{originalSource:`{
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
}`,...(ir=(lr=b.parameters)==null?void 0:lr.docs)==null?void 0:ir.source}}};var pr,mr,ur;f.parameters={...f.parameters,docs:{...(pr=f.parameters)==null?void 0:pr.docs,source:{originalSource:`{
  args: {
    dataColor: 'sol'
  }
}`,...(ur=(mr=f.parameters)==null?void 0:mr.docs)==null?void 0:ur.source}}};var gr,Cr,br;v.parameters={...v.parameters,docs:{...(gr=v.parameters)==null?void 0:gr.docs,source:{originalSource:`{
  args: {
    dataColor: 'himmel'
  }
}`,...(br=(Cr=v.parameters)==null?void 0:Cr.docs)==null?void 0:br.source}}};var fr,vr,Sr;S.parameters={...S.parameters,docs:{...(fr=S.parameters)==null?void 0:fr.docs,source:{originalSource:`{
  args: {
    dataColor: 'sand'
  }
}`,...(Sr=(vr=S.parameters)==null?void 0:vr.docs)==null?void 0:Sr.source}}};var hr,yr,xr;h.parameters={...h.parameters,docs:{...(hr=h.parameters)==null?void 0:hr.docs,source:{originalSource:`{
  args: {
    dataColor: 'fyr'
  }
}`,...(xr=(yr=h.parameters)==null?void 0:yr.docs)==null?void 0:xr.source}}};var kr,Wr,Er;y.parameters={...y.parameters,docs:{...(kr=y.parameters)==null?void 0:kr.docs,source:{originalSource:`{
  args: {
    dataColor: 'dyphav'
  }
}`,...(Er=(Wr=y.parameters)==null?void 0:Wr.docs)==null?void 0:Er.source}}};var jr,wr,zr;x.parameters={...x.parameters,docs:{...(jr=x.parameters)==null?void 0:jr.docs,source:{originalSource:`{
  args: {
    dataColor: 'skog'
  }
}`,...(zr=(wr=x.parameters)==null?void 0:wr.docs)==null?void 0:zr.source}}};export{t as Accent,i as Danger,y as Dyphav,n as Extra1,d as Extra2,h as Fyr,b as Gress,g as Hav,v as Himmel,p as Info,u as Lyng,c as Neutral,s as Primary,S as Sand,x as Skog,f as Sol,C as Stein,l as Success,m as Warning,Rr as __namedExportsOrder,Lr as default};
