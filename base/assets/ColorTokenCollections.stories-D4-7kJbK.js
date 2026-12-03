import{s as zr,j as k,b as Hr}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const Tr=["--ds-color-background-default","--ds-color-background-tinted","--ds-color-surface-default","--ds-color-surface-tinted","--ds-color-surface-hover","--ds-color-surface-active","--ds-color-border-subtle","--ds-color-border-default","--ds-color-border-strong","--ds-color-text-subtle","--ds-color-text-default","--ds-color-base-default","--ds-color-base-hover","--ds-color-base-active","--ds-color-base-contrast-subtle","--ds-color-base-contrast-default"],Ar=[...Hr.filter(r=>r!=="focus"),...zr],Dr=["dark","light"],a={width:"100%",minHeight:"5.5rem",borderRadius:"var(--ds-border-radius-md)",border:"1px solid var(--ds-color-border-subtle)",padding:"var(--ds-size-3)",display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",fontFamily:"monospace",fontSize:"var(--ds-font-size-2)",lineHeight:1.35,boxSizing:"border-box"};function Fr(r){const o=`var(${r})`;return r.startsWith("--ds-color-background-")||r.startsWith("--ds-color-surface-")?{...a,background:o,color:"var(--ds-color-text-default)",borderColor:"var(--ds-color-border-subtle)"}:r.startsWith("--ds-color-border-")?{...a,background:"var(--ds-color-surface-default)",color:"var(--ds-color-text-default)",borderWidth:"3px",borderColor:o}:r.startsWith("--ds-color-text-")?{...a,background:"var(--ds-color-surface-tinted)",color:o,borderColor:"var(--ds-color-border-subtle)"}:r.startsWith("--ds-color-base-contrast-")?{...a,background:"var(--ds-color-base-default)",color:o,borderColor:"transparent"}:{...a,background:o,color:"var(--ds-color-base-contrast-default)",borderColor:"transparent"}}const w=({dataColor:r,dataColorScheme:o})=>k.jsx("div",{"data-color":r,"data-color-scheme":o,style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:"var(--ds-size-3)",padding:"var(--ds-size-3)",background:"var(--ds-color-background-default)"},children:Tr.map(x=>k.jsx("div",{style:Fr(x),children:x},x))}),Ir={title:"Foundations/Color Collections",tags:["autodocs"],component:w,args:{dataColor:"primary"},argTypes:{dataColor:{options:Ar,control:{type:"inline-radio"},description:"Applies data-color to the preview container."},dataColorScheme:{options:Dr,control:{type:"inline-radio"},description:"Applies data-color-scheme to the preview container. Unset follows the page."}},parameters:{docs:{description:{component:"Preview of collection color tokens. The `--ds-color-*` aliases resolve to the collection set by `data-color` on an ancestor; each story below shows one collection."}}},render:r=>k.jsx(w,{...r})},e={args:{dataColor:"primary"}},s={args:{dataColor:"accent"}},t={args:{dataColor:"neutral"}},c={args:{dataColor:"extra1"}},n={args:{dataColor:"extra2"}},d={args:{dataColor:"success"}},l={args:{dataColor:"danger"}},i={args:{dataColor:"info"}},p={args:{dataColor:"warning"}},u={args:{dataColor:"lyng"}},m={args:{dataColor:"hav"}},g={args:{dataColor:"stein"}},C={args:{dataColor:"gress"}},b={args:{dataColor:"sol"}},f={args:{dataColor:"himmel"}},S={args:{dataColor:"sand"}},v={args:{dataColor:"fyr"}},h={args:{dataColor:"dyphav"}},y={args:{dataColor:"skog"}},Nr=["Primary","Accent","Neutral","Extra1","Extra2","Success","Danger","Info","Warning","Lyng","Hav","Stein","Gress","Sol","Himmel","Sand","Fyr","Dyphav","Skog"];var W,E,j;e.parameters={...e.parameters,docs:{...(W=e.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    dataColor: 'primary'
  }
}`,...(j=(E=e.parameters)==null?void 0:E.docs)==null?void 0:j.source}}};var z,H,T;s.parameters={...s.parameters,docs:{...(z=s.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    dataColor: 'accent'
  }
}`,...(T=(H=s.parameters)==null?void 0:H.docs)==null?void 0:T.source}}};var A,D,F;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    dataColor: 'neutral'
  }
}`,...(F=(D=t.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var O,P,I;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    dataColor: 'extra1'
  }
}`,...(I=(P=c.parameters)==null?void 0:P.docs)==null?void 0:I.source}}};var N,G,L;n.parameters={...n.parameters,docs:{...(N=n.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    dataColor: 'extra2'
  }
}`,...(L=(G=n.parameters)==null?void 0:G.docs)==null?void 0:L.source}}};var R,_,K;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    dataColor: 'success'
  }
}`,...(K=(_=d.parameters)==null?void 0:_.docs)==null?void 0:K.source}}};var U,$,q;l.parameters={...l.parameters,docs:{...(U=l.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    dataColor: 'danger'
  }
}`,...(q=($=l.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var B,J,M;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    dataColor: 'info'
  }
}`,...(M=(J=i.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var Q,V,X;p.parameters={...p.parameters,docs:{...(Q=p.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    dataColor: 'warning'
  }
}`,...(X=(V=p.parameters)==null?void 0:V.docs)==null?void 0:X.source}}};var Y,Z,rr;u.parameters={...u.parameters,docs:{...(Y=u.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    dataColor: 'lyng'
  }
}`,...(rr=(Z=u.parameters)==null?void 0:Z.docs)==null?void 0:rr.source}}};var or,ar,er;m.parameters={...m.parameters,docs:{...(or=m.parameters)==null?void 0:or.docs,source:{originalSource:`{
  args: {
    dataColor: 'hav'
  }
}`,...(er=(ar=m.parameters)==null?void 0:ar.docs)==null?void 0:er.source}}};var sr,tr,cr;g.parameters={...g.parameters,docs:{...(sr=g.parameters)==null?void 0:sr.docs,source:{originalSource:`{
  args: {
    dataColor: 'stein'
  }
}`,...(cr=(tr=g.parameters)==null?void 0:tr.docs)==null?void 0:cr.source}}};var nr,dr,lr;C.parameters={...C.parameters,docs:{...(nr=C.parameters)==null?void 0:nr.docs,source:{originalSource:`{
  args: {
    dataColor: 'gress'
  }
}`,...(lr=(dr=C.parameters)==null?void 0:dr.docs)==null?void 0:lr.source}}};var ir,pr,ur;b.parameters={...b.parameters,docs:{...(ir=b.parameters)==null?void 0:ir.docs,source:{originalSource:`{
  args: {
    dataColor: 'sol'
  }
}`,...(ur=(pr=b.parameters)==null?void 0:pr.docs)==null?void 0:ur.source}}};var mr,gr,Cr;f.parameters={...f.parameters,docs:{...(mr=f.parameters)==null?void 0:mr.docs,source:{originalSource:`{
  args: {
    dataColor: 'himmel'
  }
}`,...(Cr=(gr=f.parameters)==null?void 0:gr.docs)==null?void 0:Cr.source}}};var br,fr,Sr;S.parameters={...S.parameters,docs:{...(br=S.parameters)==null?void 0:br.docs,source:{originalSource:`{
  args: {
    dataColor: 'sand'
  }
}`,...(Sr=(fr=S.parameters)==null?void 0:fr.docs)==null?void 0:Sr.source}}};var vr,hr,yr;v.parameters={...v.parameters,docs:{...(vr=v.parameters)==null?void 0:vr.docs,source:{originalSource:`{
  args: {
    dataColor: 'fyr'
  }
}`,...(yr=(hr=v.parameters)==null?void 0:hr.docs)==null?void 0:yr.source}}};var xr,kr,wr;h.parameters={...h.parameters,docs:{...(xr=h.parameters)==null?void 0:xr.docs,source:{originalSource:`{
  args: {
    dataColor: 'dyphav'
  }
}`,...(wr=(kr=h.parameters)==null?void 0:kr.docs)==null?void 0:wr.source}}};var Wr,Er,jr;y.parameters={...y.parameters,docs:{...(Wr=y.parameters)==null?void 0:Wr.docs,source:{originalSource:`{
  args: {
    dataColor: 'skog'
  }
}`,...(jr=(Er=y.parameters)==null?void 0:Er.docs)==null?void 0:jr.source}}};export{s as Accent,l as Danger,h as Dyphav,c as Extra1,n as Extra2,v as Fyr,C as Gress,m as Hav,f as Himmel,i as Info,u as Lyng,t as Neutral,e as Primary,S as Sand,y as Skog,b as Sol,g as Stein,d as Success,p as Warning,Nr as __namedExportsOrder,Ir as default};
