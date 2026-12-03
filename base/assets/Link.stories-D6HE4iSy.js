import{S as P,as as s,j as e,d as Q,I as X}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const ee={title:"Components/Actions/Link",component:s,decorators:[P],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/link/overview)"}}}},Y=Math.floor(Math.random()*1e3),r="https://designsystemet.no/?="+Y,i={args:{children:"Gå til designsystemet",href:r}},c={args:{children:"Liten link",href:r,"data-size":"sm"}},d={args:{children:"Større link",href:r,"data-size":"lg"}},m={args:{children:"Link uten underline",href:r,underline:!1}},l={args:{children:"Besøk linken for å se visited state",href:"https://arngren.net/"}},p={args:{children:"Legg til kai",href:"https://arngren.net/",icon:"anchor"}},h={args:{children:"Legg til kai",href:"https://arngren.net/",icon:"anchor",underline:!1}},a=()=>e.jsxs(e.Fragment,{children:[e.jsxs("span",{children:["Vi bruker komponenter fra ",e.jsx(s,{href:r,children:"et fantastisk designsystem"}),"."]}),e.jsx(Q,{gap:4,children:e.jsxs(s,{href:"mailto:designsystem@digdir.no",children:[e.jsx(X,{material:"person","aria-hidden":!0}),e.jsx("span",{children:"Kontakt oss"})]})})]}),n=()=>e.jsx("span",{children:e.jsx(s,{href:r,children:"Dette er en lenke som brekker over flere linjer"})});n.decorators=[J=>e.jsx("div",{style:{width:"200px"},children:e.jsx(J,{})})];const t=()=>e.jsx("span",{children:e.jsx(s,{"data-color":"neutral",href:r,children:"Neutral"})}),o=()=>e.jsx("span",{children:e.jsx(s,{"data-color":"accent",href:r,children:"Accent"})});a.__docgenInfo={description:"",methods:[],displayName:"InText"};n.__docgenInfo={description:"",methods:[],displayName:"LongLink"};t.__docgenInfo={description:"",methods:[],displayName:"Neutral"};o.__docgenInfo={description:"",methods:[],displayName:"Accent"};const re=["Normal","NormalSm","NormalLg","UtenUnderline","Visited","WithIcon","WithIconAndNoUnderline","InText","LongLink","Neutral","Accent"];var g,u,k;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    children: 'Gå til designsystemet',
    href: designsystemetLink
  }
}`,...(k=(u=i.parameters)==null?void 0:u.docs)==null?void 0:k.source}}};var f,L,x;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    children: 'Liten link',
    href: designsystemetLink,
    'data-size': 'sm'
  }
}`,...(x=(L=c.parameters)==null?void 0:L.docs)==null?void 0:x.source}}};var y,j,S;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    children: 'Større link',
    href: designsystemetLink,
    'data-size': 'lg'
  }
}`,...(S=(j=d.parameters)==null?void 0:j.docs)==null?void 0:S.source}}};var N,I,_;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    children: 'Link uten underline',
    href: designsystemetLink,
    underline: false
  }
}`,...(_=(I=m.parameters)==null?void 0:I.docs)==null?void 0:_.source}}};var v,A,U;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    children: 'Besøk linken for å se visited state',
    href: 'https://arngren.net/'
  }
}`,...(U=(A=l.parameters)==null?void 0:A.docs)==null?void 0:U.source}}};var b,D,z;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    children: 'Legg til kai',
    href: 'https://arngren.net/',
    icon: 'anchor'
  }
}`,...(z=(D=p.parameters)==null?void 0:D.docs)==null?void 0:z.source}}};var E,T,V;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    children: 'Legg til kai',
    href: 'https://arngren.net/',
    icon: 'anchor',
    underline: false
  }
}`,...(V=(T=h.parameters)==null?void 0:T.docs)==null?void 0:V.source}}};var W,F,w;a.parameters={...a.parameters,docs:{...(W=a.parameters)==null?void 0:W.docs,source:{originalSource:`() => <>
    <span>
      Vi bruker komponenter fra <Link href={designsystemetLink}>et fantastisk designsystem</Link>.
    </span>
    <Surface gap={4}>
      <Link href="mailto:designsystem@digdir.no">
        <Icon material="person" aria-hidden />
        <span>Kontakt oss</span>
      </Link>
    </Surface>
  </>`,...(w=(F=a.parameters)==null?void 0:F.docs)==null?void 0:w.source}}};var B,G,K;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`() => <span>
    <Link href={designsystemetLink}>Dette er en lenke som brekker over flere linjer</Link>
  </span>`,...(K=(G=n.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};var M,C,O;t.parameters={...t.parameters,docs:{...(M=t.parameters)==null?void 0:M.docs,source:{originalSource:`() => <span>
    <Link data-color="neutral" href={designsystemetLink}>
      Neutral
    </Link>
  </span>`,...(O=(C=t.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};var R,q,H;o.parameters={...o.parameters,docs:{...(R=o.parameters)==null?void 0:R.docs,source:{originalSource:`() => <span>
    <Link data-color="accent" href={designsystemetLink}>
      Accent
    </Link>
  </span>`,...(H=(q=o.parameters)==null?void 0:q.docs)==null?void 0:H.source}}};export{o as Accent,a as InText,n as LongLink,t as Neutral,i as Normal,d as NormalLg,c as NormalSm,m as UtenUnderline,l as Visited,p as WithIcon,h as WithIconAndNoUnderline,re as __namedExportsOrder,ee as default};
