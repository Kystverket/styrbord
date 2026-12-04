var M=Object.defineProperty;var m=(r,t)=>M(r,"name",{value:t,configurable:!0});import{S as U,bg as F,j as e,bh as p,d as h,bi as N}from"./iframe-BoThZ4Qd.js";import"./preload-helper-WZGGo0DI.js";const J={title:"Components/Data display/Card",component:F,decorators:[U],tags:["autodocs","ds-override"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/card/overview)"}}},argTypes:{variant:{options:["default","tinted"],control:{type:"radio"}}}},n={args:{children:e.jsx("p",{children:"Dette er et default kort med standardinnhold."}),variant:"default"}},O=[void 0,"primary","neutral","success","danger","warning","accent","extra1","extra2"],R=["default","tinted"],a=m(()=>e.jsx(h,{gap:4,children:O.map(r=>R.map(t=>e.jsx(h,{horizontal:!0,align:"center",gap:2,children:e.jsx(F,{"data-color":r,variant:t,children:e.jsxs(N,{children:[e.jsxs(p,{children:[r?r.toString().substring(0,1).toUpperCase()+r.toString().substring(1):"Default"," ",t]}),e.jsx("p",{children:"Most provide as with carried business are much better more the perfected designer. Writing slightly explain desk unable at supposedly about this"})]})})},String(r)+String(t))))}),"ColorVariants"),o={args:{children:e.jsx("p",{children:"Dette er et tinted kort med standardinnhold."}),variant:"tinted"}},s={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(p,{icon:"anchor",children:"Tittel"}),e.jsx("p",{children:"Dette er et kort med tittel og et ikon"})]})}},i={args:{children:"Dette er et kort med en tittel",title:"Kort med tittel"}},d={args:{variant:"tinted",children:e.jsxs(e.Fragment,{children:[e.jsx(p,{icon:"arrow_right_alt",href:"/?path=/docs/components-data-display-card--docs",children:"Kort med lenke i tittel og ikon"}),e.jsx("p",{children:"Dette er et kort med linktittel og et ikon"})]})}},c={args:{asChild:!0,children:e.jsx("a",{href:"/?path=/docs/components-data-display-card--docs",rel:"noopener noreferrer",target:"_blank",children:"Dette er et kort med navigering"})}},l={args:{asChild:!0,children:e.jsx("button",{type:"button",children:"Dette er et kort som en knapp"})}};a.__docgenInfo={description:"",methods:[],displayName:"ColorVariants"};const P=["Default","ColorVariants","Colors","CardWithTitleAndIcon","CardWithTitle","CardWithLinkInTitle","CardAsLink","CardAsButton"];var u,g,k;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    children: <p>Dette er et default kort med standardinnhold.</p>,
    variant: 'default'
  }
}`,...(k=(g=n.parameters)==null?void 0:g.docs)==null?void 0:k.source}}};var C,f,x;a.parameters={...a.parameters,docs:{...(C=a.parameters)==null?void 0:C.docs,source:{originalSource:`() => <Surface gap={4}>
    {colors.map(color => colorVariants.map(colorVariant => <Surface key={String(color) + String(colorVariant)} horizontal align="center" gap={2}>
          <Card data-color={color} variant={colorVariant}>
            <CardBlock>
              <CardTitle>
                {color ? color.toString().substring(0, 1).toUpperCase() + color.toString().substring(1) : 'Default'}{' '}
                {colorVariant}
              </CardTitle>
              <p>
                Most provide as with carried business are much better more the perfected designer. Writing slightly
                explain desk unable at supposedly about this
              </p>
            </CardBlock>
          </Card>
        </Surface>))}
  </Surface>`,...(x=(f=a.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var b,S,D;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    children: <p>Dette er et tinted kort med standardinnhold.</p>,
    variant: 'tinted'
  }
}`,...(D=(S=o.parameters)==null?void 0:S.docs)==null?void 0:D.source}}};var j,y,v;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    children: <>
        <CardTitle icon="anchor">Tittel</CardTitle>
        <p>Dette er et kort med tittel og et ikon</p>
      </>
  }
}`,...(v=(y=s.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var T,_,W;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    children: 'Dette er et kort med en tittel',
    title: 'Kort med tittel'
  }
}`,...(W=(_=i.parameters)==null?void 0:_.docs)==null?void 0:W.source}}};var V,w,A;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    variant: 'tinted',
    children: <>
        <CardTitle icon="arrow_right_alt" href="/?path=/docs/components-data-display-card--docs">
          Kort med lenke i tittel og ikon
        </CardTitle>
        <p>Dette er et kort med linktittel og et ikon</p>
      </>
  }
}`,...(A=(w=d.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var B,I,K;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    asChild: true,
    children: <a href="/?path=/docs/components-data-display-card--docs" rel="noopener noreferrer" target="_blank">
        Dette er et kort med navigering
      </a>
  }
}`,...(K=(I=c.parameters)==null?void 0:I.docs)==null?void 0:K.source}}};var L,z,E;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    asChild: true,
    children: <button type="button">Dette er et kort som en knapp</button>
  }
}`,...(E=(z=l.parameters)==null?void 0:z.docs)==null?void 0:E.source}}};export{l as CardAsButton,c as CardAsLink,d as CardWithLinkInTitle,i as CardWithTitle,s as CardWithTitleAndIcon,a as ColorVariants,o as Colors,n as Default,P as __namedExportsOrder,J as default};
