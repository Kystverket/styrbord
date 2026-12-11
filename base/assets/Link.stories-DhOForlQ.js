var X=Object.defineProperty;var a=(u,Q)=>X(u,"name",{value:Q,configurable:!0});import{S as Y,as as s,j as e,d as Z,I as $}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const ae={title:"Komponenter/Handlinger/Link",component:s,decorators:[Y],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/link/overview)"}}}},ee=Math.floor(Math.random()*1e3),r="https://designsystemet.no/?="+ee,c={args:{children:"Gå til designsystemet",href:r}},d={args:{children:"Liten link",href:r,"data-size":"sm"}},m={args:{children:"Større link",href:r,"data-size":"lg"}},l={args:{children:"Link uten underline",href:r,underline:!1}},p={args:{children:"Besøk linken for å se visited state",href:"https://arngren.net/"}},g={args:{children:"Legg til kai",href:"https://arngren.net/",icon:"anchor"}},h={args:{children:"Legg til kai",href:"https://arngren.net/",icon:"anchor",underline:!1}},t=a(()=>e.jsxs(e.Fragment,{children:[e.jsxs("span",{children:["Vi bruker komponenter fra ",e.jsx(s,{href:r,children:"et fantastisk designsystem"}),"."]}),e.jsx(Z,{gap:4,children:e.jsxs(s,{href:"mailto:designsystem@digdir.no",children:[e.jsx($,{material:"person","aria-hidden":!0}),e.jsx("span",{children:"Kontakt oss"})]})})]}),"InText"),n=a(()=>e.jsx("span",{children:e.jsx(s,{href:r,children:"Dette er en lenke som brekker over flere linjer"})}),"LongLink");n.decorators=[u=>e.jsx("div",{style:{width:"200px"},children:e.jsx(u,{})})];const o=a(()=>e.jsx("span",{children:e.jsx(s,{"data-color":"neutral",href:r,children:"Neutral"})}),"Neutral"),i=a(()=>e.jsx("span",{children:e.jsx(s,{"data-color":"accent",href:r,children:"Accent"})}),"Accent");t.__docgenInfo={description:"",methods:[],displayName:"InText"};n.__docgenInfo={description:"",methods:[],displayName:"LongLink"};o.__docgenInfo={description:"",methods:[],displayName:"Neutral"};i.__docgenInfo={description:"",methods:[],displayName:"Accent"};const te=["Normal","NormalSm","NormalLg","UtenUnderline","Visited","WithIcon","WithIconAndNoUnderline","InText","LongLink","Neutral","Accent"];var k,f,L;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    children: 'Gå til designsystemet',
    href: designsystemetLink
  }
}`,...(L=(f=c.parameters)==null?void 0:f.docs)==null?void 0:L.source}}};var x,y,j;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    children: 'Liten link',
    href: designsystemetLink,
    'data-size': 'sm'
  }
}`,...(j=(y=d.parameters)==null?void 0:y.docs)==null?void 0:j.source}}};var S,N,I;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    children: 'Større link',
    href: designsystemetLink,
    'data-size': 'lg'
  }
}`,...(I=(N=m.parameters)==null?void 0:N.docs)==null?void 0:I.source}}};var _,v,A;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    children: 'Link uten underline',
    href: designsystemetLink,
    underline: false
  }
}`,...(A=(v=l.parameters)==null?void 0:v.docs)==null?void 0:A.source}}};var U,b,D;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    children: 'Besøk linken for å se visited state',
    href: 'https://arngren.net/'
  }
}`,...(D=(b=p.parameters)==null?void 0:b.docs)==null?void 0:D.source}}};var z,E,T;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    children: 'Legg til kai',
    href: 'https://arngren.net/',
    icon: 'anchor'
  }
}`,...(T=(E=g.parameters)==null?void 0:E.docs)==null?void 0:T.source}}};var V,W,F;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    children: 'Legg til kai',
    href: 'https://arngren.net/',
    icon: 'anchor',
    underline: false
  }
}`,...(F=(W=h.parameters)==null?void 0:W.docs)==null?void 0:F.source}}};var K,w,B;t.parameters={...t.parameters,docs:{...(K=t.parameters)==null?void 0:K.docs,source:{originalSource:`() => <>
    <span>
      Vi bruker komponenter fra <Link href={designsystemetLink}>et fantastisk designsystem</Link>.
    </span>
    <Surface gap={4}>
      <Link href="mailto:designsystem@digdir.no">
        <Icon material="person" aria-hidden />
        <span>Kontakt oss</span>
      </Link>
    </Surface>
  </>`,...(B=(w=t.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var G,M,H;n.parameters={...n.parameters,docs:{...(G=n.parameters)==null?void 0:G.docs,source:{originalSource:`() => <span>
    <Link href={designsystemetLink}>Dette er en lenke som brekker over flere linjer</Link>
  </span>`,...(H=(M=n.parameters)==null?void 0:M.docs)==null?void 0:H.source}}};var O,R,q;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`() => <span>
    <Link data-color="neutral" href={designsystemetLink}>
      Neutral
    </Link>
  </span>`,...(q=(R=o.parameters)==null?void 0:R.docs)==null?void 0:q.source}}};var C,J,P;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`() => <span>
    <Link data-color="accent" href={designsystemetLink}>
      Accent
    </Link>
  </span>`,...(P=(J=i.parameters)==null?void 0:J.docs)==null?void 0:P.source}}};export{i as Accent,t as InText,n as LongLink,o as Neutral,c as Normal,m as NormalLg,d as NormalSm,l as UtenUnderline,p as Visited,g as WithIcon,h as WithIconAndNoUnderline,te as __namedExportsOrder,ae as default};
