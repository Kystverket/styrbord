import{br as j,bs as gr,bt as mr,b as hr,s as fr,S as yr,d as e,j as r,H as t,r as z,P as xr}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const kr={title:"Components/Layout/Surface",component:e,decorators:[yr],tags:["autodocs","kyv"],argTypes:{"data-color":{options:[void 0,...hr,...fr],control:{type:"select"}},"data-color-variant":{options:[void 0,...mr],control:{type:"radio"}},"border-style":{options:gr,control:{type:"radio"}},gap:{options:j,control:{type:"select"}},p:{options:[void 0,...j],control:{type:"select"}},m:{options:[void 0,...j],control:{type:"select"}}}},c=r.jsxs(r.Fragment,{children:[r.jsx(e,{"data-color":"primary",p:4,children:"Første"}),r.jsx(e,{p:4,"data-color":"lyng","data-color-variant":"subtle",children:"Andre"}),r.jsx(e,{p:4,"data-color":"lyng","data-color-variant":"tinted",children:"Tredje"}),r.jsx(e,{p:4,"data-color":"lyng","data-color-variant":"base",children:"Fjerde"})]}),i={args:{children:c,gap:2}},d={args:{children:c,gap:2,horizontal:!0}},l={args:{children:c,gap:8}},p={args:{children:c,gap:4,horizontal:!0,justify:"end",align:"center"}},u={args:{children:c,gap:4,horizontal:!0,justify:"between",align:"center"}},wr=[{p:8,pb:4,mt:2},{m:8,pr:12},{p:15,px:4,py:0},{p:15,pl:0,pt:2,pr:4,pb:8},{m:15,mx:0,my:4},{m:15,ml:0,mt:2,mr:4,mb:8}],g={args:{gap:4,align:"start",children:wr.map(a=>{const n=Object.entries(a).map(([s,Sr])=>`${s}={${Sr}}`).join(" ");return r.jsx(e,{"data-color":"gress","data-color-variant":"tinted","border-style":"solid",children:r.jsx(e,{"data-color":"sol","data-color-variant":"tinted",...a,children:n})},n)})}},m={args:{gap:1,align:"start",children:j.map(a=>r.jsxs(e,{horizontal:!0,align:"center",gap:4,children:[r.jsx("code",{style:{width:"4rem"},children:a}),r.jsx(e,{"data-color":"primary","data-color-variant":"base",p:a,radius:"sm"})]},a))}},h={args:{gap:4,children:["sm","md","lg"].map(a=>r.jsxs(e,{"data-size":a,"data-color":"primary",p:6,gap:4,radius:"lg",horizontal:!0,children:[r.jsxs(e,{p:4,"data-color":"info",children:['data-size="',a,'"']}),r.jsx(e,{p:4,"data-color":"info",children:"p={6} gap={4}"})]},a))}},f={args:{gap:4,children:[...hr,...fr].map(a=>r.jsxs(e,{gap:2,children:[r.jsx(t,{level:3,"data-size":"2xs",children:a}),r.jsx(e,{horizontal:"screen-sm",gap:2,children:mr.map(n=>r.jsx(e,{"data-color":a,"data-color-variant":n,"border-style":"solid",p:4,radius:"lg",grow:!0,children:n},n))})]},a))}},S={args:{gap:4,horizontal:!0,wrap:!0,children:gr.map(a=>r.jsx(e,{"data-color":"neutral","border-style":a,p:6,radius:"lg",children:a},a))}},y={args:{gap:4,horizontal:!0,wrap:!0,children:["none","default","sm","md","lg","xl","full"].map(a=>r.jsx(e,{"data-color":"primary",radius:a,p:6,"border-style":"solid",children:a},a))}},x={args:{gap:8,children:r.jsxs(r.Fragment,{children:[r.jsx(t,{level:3,"data-size":"xs",children:"Grow"}),r.jsxs(e,{gap:4,horizontal:!0,children:[r.jsx(e,{"data-color":"primary",p:4,grow:3,children:"3"}),r.jsx(e,{p:4,"data-color":"info",grow:2,children:"2"}),r.jsx(e,{p:4,"data-color":"success",grow:1,children:"1"})]}),r.jsx(t,{level:3,"data-size":"xs",children:"Wrap"}),r.jsxs(e,{gap:4,horizontal:!0,wrap:!0,children:[r.jsx(e,{"data-color":"primary",p:4,grow:!0,basis:30,children:"1"}),r.jsx(e,{p:4,"data-color":"info",grow:!0,basis:30,children:"2"}),r.jsx(e,{p:4,"data-color":"success",grow:!0,basis:30,children:"3"})]}),r.jsx(t,{level:3,"data-size":"xs",children:"Reverse wrap"}),r.jsxs(e,{gap:4,horizontal:!0,wrap:"reverse",children:[r.jsx(e,{"data-color":"primary",p:4,grow:!0,basis:30,children:"1"}),r.jsx(e,{p:4,"data-color":"info",grow:!0,basis:30,children:"2"}),r.jsx(e,{p:4,"data-color":"success",grow:!0,basis:30,children:"3"})]})]})}},jr=()=>{const[a,n]=z.useState(()=>window.innerWidth);return z.useEffect(()=>{const s=()=>n(window.innerWidth);return window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)},[]),r.jsxs(xr,{children:["Vinduet er nå ",a,"px bredt."]})},zr=[["screen-xxs",384],["screen-xs",512],["screen-sm",640],["screen-md",768],["screen-lg",1024]],o={parameters:{docs:{story:{inline:!1,height:"58rem"}}},args:{gap:8,children:r.jsxs(r.Fragment,{children:[r.jsx(jr,{}),zr.map(([a,n])=>r.jsxs(e,{gap:2,children:[r.jsxs(t,{level:3,"data-size":"2xs",children:['horizontal="',a,'", på rad fra ',n,"px"]}),r.jsx(e,{gap:4,horizontal:a,children:[1,2,3].map(s=>r.jsx(e,{"data-color":"primary","border-style":"solid",p:4,grow:!0,children:s},s))})]},a))]})}},w={args:{gap:4,children:r.jsxs(r.Fragment,{children:[r.jsx(e,{"data-color":"primary",p:4,show:"screen-md",children:'show="screen-md" — synlig fra md og opp'}),r.jsx(e,{p:4,"data-color":"info",hide:"screen-md",children:'hide="screen-md" — skjult fra md og opp'})]})}},Hr=["Default","Horizontal","Gap","HorizontalJustifyEnd","HorizontalJustifyBetween","Spacings","Sizes","DataSize","Colors","BorderStyles","Radius","WrapAndBasis","HorizontalBreakpoints","ShowAndHide"];var b,v,k;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 2
  }
}`,...(k=(v=i.parameters)==null?void 0:v.docs)==null?void 0:k.source}}};var H,E,B;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 2,
    horizontal: true
  }
}`,...(B=(E=d.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};var C,q,F;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 8
  }
}`,...(F=(q=l.parameters)==null?void 0:q.docs)==null?void 0:F.source}}};var W,D,A;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 4,
    horizontal: true,
    justify: 'end',
    align: 'center'
  }
}`,...(A=(D=p.parameters)==null?void 0:D.docs)==null?void 0:A.source}}};var R,V,G;u.parameters={...u.parameters,docs:{...(R=u.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 4,
    horizontal: true,
    justify: 'between',
    align: 'center'
  }
}`,...(G=(V=u.parameters)==null?void 0:V.docs)==null?void 0:G.source}}};var J,P,$;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    gap: 4,
    align: 'start',
    children: spacingExamples.map(spacing => {
      const label = Object.entries(spacing).map(([key, value]) => \`\${key}={\${value}}\`).join(' ');
      return <Surface key={label} data-color="gress" data-color-variant="tinted" border-style="solid">
          <Surface data-color="sol" data-color-variant="tinted" {...spacing}>
            {label}
          </Surface>
        </Surface>;
    })
  }
}`,...($=(P=g.parameters)==null?void 0:P.docs)==null?void 0:$.source}}};var L,O,T;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    gap: 1,
    align: 'start',
    children: surfaceSizes.map(size => <Surface key={size} horizontal align="center" gap={4}>
        <code style={{
        width: '4rem'
      }}>{size}</code>
        <Surface data-color="primary" data-color-variant="base" p={size} radius="sm" />
      </Surface>)
  }
}`,...(T=(O=m.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var _,I,K;h.parameters={...h.parameters,docs:{...(_=h.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    gap: 4,
    children: (['sm', 'md', 'lg'] as const).map(dataSize => <Surface key={dataSize} data-size={dataSize} data-color="primary" p={6} gap={4} radius="lg" horizontal>
        <Surface p={4} data-color="info">
          data-size=&quot;{dataSize}&quot;
        </Surface>
        <Surface p={4} data-color="info">
          p=&#123;6&#125; gap=&#123;4&#125;
        </Surface>
      </Surface>)
  }
}`,...(K=(I=h.parameters)==null?void 0:I.docs)==null?void 0:K.source}}};var M,N,Q;f.parameters={...f.parameters,docs:{...(M=f.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    gap: 4,
    children: [...styrbordSemanticColors, ...styrbordPaletteColors].map(color => <Surface key={color} gap={2}>
        <Heading level={3} data-size="2xs">
          {color}
        </Heading>
        <Surface horizontal="screen-sm" gap={2}>
          {surfaceColorVariants.map(variant => <Surface key={variant} data-color={color} data-color-variant={variant} border-style="solid" p={4} radius="lg" grow>
              {variant}
            </Surface>)}
        </Surface>
      </Surface>)
  }
}`,...(Q=(N=f.parameters)==null?void 0:N.docs)==null?void 0:Q.source}}};var U,X,Y;S.parameters={...S.parameters,docs:{...(U=S.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    gap: 4,
    horizontal: true,
    wrap: true,
    children: surfaceBorderStyles.map(borderStyle => <Surface key={borderStyle} data-color="neutral" border-style={borderStyle} p={6} radius="lg">
        {borderStyle}
      </Surface>)
  }
}`,...(Y=(X=S.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,rr,er;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    gap: 4,
    horizontal: true,
    wrap: true,
    children: (['none', 'default', 'sm', 'md', 'lg', 'xl', 'full'] as const).map(radius => <Surface key={radius} data-color="primary" radius={radius} p={6} border-style="solid">
        {radius}
      </Surface>)
  }
}`,...(er=(rr=y.parameters)==null?void 0:rr.docs)==null?void 0:er.source}}};var ar,nr,sr;x.parameters={...x.parameters,docs:{...(ar=x.parameters)==null?void 0:ar.docs,source:{originalSource:`{
  args: {
    gap: 8,
    children: <>
        <Heading level={3} data-size="xs">
          Grow
        </Heading>
        <Surface gap={4} horizontal>
          <Surface data-color="primary" p={4} grow={3}>
            3
          </Surface>
          <Surface p={4} data-color="info" grow={2}>
            2
          </Surface>
          <Surface p={4} data-color="success" grow={1}>
            1
          </Surface>
        </Surface>
        <Heading level={3} data-size="xs">
          Wrap
        </Heading>
        <Surface gap={4} horizontal wrap>
          <Surface data-color="primary" p={4} grow basis={30}>
            1
          </Surface>
          <Surface p={4} data-color="info" grow basis={30}>
            2
          </Surface>
          <Surface p={4} data-color="success" grow basis={30}>
            3
          </Surface>
        </Surface>
        <Heading level={3} data-size="xs">
          Reverse wrap
        </Heading>
        <Surface gap={4} horizontal wrap="reverse">
          <Surface data-color="primary" p={4} grow basis={30}>
            1
          </Surface>
          <Surface p={4} data-color="info" grow basis={30}>
            2
          </Surface>
          <Surface p={4} data-color="success" grow basis={30}>
            3
          </Surface>
        </Surface>
      </>
  }
}`,...(sr=(nr=x.parameters)==null?void 0:nr.docs)==null?void 0:sr.source}}};var or,tr,cr,ir,dr;o.parameters={...o.parameters,docs:{...(or=o.parameters)==null?void 0:or.docs,source:{originalSource:`{
  parameters: {
    // In its own iframe on the docs page too: the breakpoints are media queries, and inline they would measure the
    // whole browser window instead of the preview.
    docs: {
      story: {
        inline: false,
        height: '58rem'
      }
    }
  },
  args: {
    gap: 8,
    children: <>
        <ViewportWidth />
        {breakpoints.map(([screen, width]) => <Surface key={screen} gap={2}>
            <Heading level={3} data-size="2xs">
              horizontal=&quot;{screen}&quot;, på rad fra {width}px
            </Heading>
            <Surface gap={4} horizontal={screen}>
              {[1, 2, 3].map(n => <Surface key={n} data-color="primary" border-style="solid" p={4} grow>
                  {n}
                </Surface>)}
            </Surface>
          </Surface>)}
      </>
  }
}`,...(cr=(tr=o.parameters)==null?void 0:tr.docs)==null?void 0:cr.source},description:{story:"`horizontal` kan få et brytepunkt i stedet for `true`. Da ligger barna under hverandre på smale skjermer og legger\nseg på rad fra brytepunktet og opp. Endre bredden med viewport-knappen i verktøylinja (Canvas), eller endre\nstørrelsen på nettleservinduet. Brytepunktene følger bredden på vinduet (her: forhåndsvisningen), ikke på containeren.",...(dr=(ir=o.parameters)==null?void 0:ir.docs)==null?void 0:dr.description}}};var lr,pr,ur;w.parameters={...w.parameters,docs:{...(lr=w.parameters)==null?void 0:lr.docs,source:{originalSource:`{
  args: {
    gap: 4,
    children: <>
        <Surface data-color="primary" p={4} show="screen-md">
          show=&quot;screen-md&quot; — synlig fra md og opp
        </Surface>
        <Surface p={4} data-color="info" hide="screen-md">
          hide=&quot;screen-md&quot; — skjult fra md og opp
        </Surface>
      </>
  }
}`,...(ur=(pr=w.parameters)==null?void 0:pr.docs)==null?void 0:ur.source}}};export{S as BorderStyles,f as Colors,h as DataSize,i as Default,l as Gap,d as Horizontal,o as HorizontalBreakpoints,u as HorizontalJustifyBetween,p as HorizontalJustifyEnd,y as Radius,w as ShowAndHide,m as Sizes,g as Spacings,x as WrapAndBasis,Hr as __namedExportsOrder,kr as default};
