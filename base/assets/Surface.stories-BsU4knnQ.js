var xr=Object.defineProperty;var z=(a,n)=>xr(a,"name",{value:n,configurable:!0});import{br as j,bs as mr,bt as hr,b as fr,s as Sr,S as wr,d as e,j as r,H as t,r as b,P as jr}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const Br={title:"Komponenter/Layout/Surface",component:e,decorators:[wr],tags:["autodocs","kyv"],argTypes:{"data-color":{options:[void 0,...fr,...Sr],control:{type:"select"}},"data-color-variant":{options:[void 0,...hr],control:{type:"radio"}},"border-style":{options:mr,control:{type:"radio"}},gap:{options:j,control:{type:"select"}},p:{options:[void 0,...j],control:{type:"select"}},m:{options:[void 0,...j],control:{type:"select"}}}},c=r.jsxs(r.Fragment,{children:[r.jsx(e,{"data-color":"primary",p:4,children:"Første"}),r.jsx(e,{p:4,"data-color":"lyng","data-color-variant":"subtle",children:"Andre"}),r.jsx(e,{p:4,"data-color":"lyng","data-color-variant":"tinted",children:"Tredje"}),r.jsx(e,{p:4,"data-color":"lyng","data-color-variant":"base",children:"Fjerde"})]}),i={args:{children:c,gap:2}},d={args:{children:c,gap:2,horizontal:!0}},l={args:{children:c,gap:8}},p={args:{children:c,gap:4,horizontal:!0,justify:"end",align:"center"}},u={args:{children:c,gap:4,horizontal:!0,justify:"between",align:"center"}},zr=[{p:8,pb:4,mt:2},{m:8,pr:12},{p:15,px:4,py:0},{p:15,pl:0,pt:2,pr:4,pb:8},{m:15,mx:0,my:4},{m:15,ml:0,mt:2,mr:4,mb:8}],g={args:{gap:4,align:"start",children:zr.map(a=>{const n=Object.entries(a).map(([s,yr])=>`${s}={${yr}}`).join(" ");return r.jsx(e,{"data-color":"gress","data-color-variant":"tinted","border-style":"solid",children:r.jsx(e,{"data-color":"sol","data-color-variant":"tinted",...a,children:n})},n)})}},m={args:{gap:1,align:"start",children:j.map(a=>r.jsxs(e,{horizontal:!0,align:"center",gap:4,children:[r.jsx("code",{style:{width:"4rem"},children:a}),r.jsx(e,{"data-color":"primary","data-color-variant":"base",p:a,radius:"sm"})]},a))}},h={args:{gap:4,children:["sm","md","lg"].map(a=>r.jsxs(e,{"data-size":a,"data-color":"primary",p:6,gap:4,radius:"lg",horizontal:!0,children:[r.jsxs(e,{p:4,"data-color":"info",children:['data-size="',a,'"']}),r.jsx(e,{p:4,"data-color":"info",children:"p={6} gap={4}"})]},a))}},f={args:{gap:4,children:[...fr,...Sr].map(a=>r.jsxs(e,{gap:2,children:[r.jsx(t,{level:3,"data-size":"2xs",children:a}),r.jsx(e,{horizontal:"screen-sm",gap:2,children:hr.map(n=>r.jsx(e,{"data-color":a,"data-color-variant":n,"border-style":"solid",p:4,radius:"lg",grow:!0,children:n},n))})]},a))}},S={args:{gap:4,horizontal:!0,wrap:!0,children:mr.map(a=>r.jsx(e,{"data-color":"neutral","border-style":a,p:6,radius:"lg",children:a},a))}},y={args:{gap:4,horizontal:!0,wrap:!0,children:["none","default","sm","md","lg","xl","full"].map(a=>r.jsx(e,{"data-color":"primary",radius:a,p:6,"border-style":"solid",children:a},a))}},x={args:{gap:8,children:r.jsxs(r.Fragment,{children:[r.jsx(t,{level:3,"data-size":"xs",children:"Grow"}),r.jsxs(e,{gap:4,horizontal:!0,children:[r.jsx(e,{"data-color":"primary",p:4,grow:3,children:"3"}),r.jsx(e,{p:4,"data-color":"info",grow:2,children:"2"}),r.jsx(e,{p:4,"data-color":"success",grow:1,children:"1"})]}),r.jsx(t,{level:3,"data-size":"xs",children:"Wrap"}),r.jsxs(e,{gap:4,horizontal:!0,wrap:!0,children:[r.jsx(e,{"data-color":"primary",p:4,grow:!0,basis:30,children:"1"}),r.jsx(e,{p:4,"data-color":"info",grow:!0,basis:30,children:"2"}),r.jsx(e,{p:4,"data-color":"success",grow:!0,basis:30,children:"3"})]}),r.jsx(t,{level:3,"data-size":"xs",children:"Reverse wrap"}),r.jsxs(e,{gap:4,horizontal:!0,wrap:"reverse",children:[r.jsx(e,{"data-color":"primary",p:4,grow:!0,basis:30,children:"1"}),r.jsx(e,{p:4,"data-color":"info",grow:!0,basis:30,children:"2"}),r.jsx(e,{p:4,"data-color":"success",grow:!0,basis:30,children:"3"})]})]})}},br=z(()=>{const[a,n]=b.useState(()=>window.innerWidth);return b.useEffect(()=>{const s=z(()=>n(window.innerWidth),"update");return window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)},[]),r.jsxs(jr,{children:["Vinduet er nå ",a,"px bredt."]})},"ViewportWidth"),vr=[["screen-xxs",384],["screen-xs",512],["screen-sm",640],["screen-md",768],["screen-lg",1024]],o={parameters:{docs:{story:{inline:!1,height:"58rem"}}},args:{gap:8,children:r.jsxs(r.Fragment,{children:[r.jsx(br,{}),vr.map(([a,n])=>r.jsxs(e,{gap:2,children:[r.jsxs(t,{level:3,"data-size":"2xs",children:['horizontal="',a,'", på rad fra ',n,"px"]}),r.jsx(e,{gap:4,horizontal:a,children:[1,2,3].map(s=>r.jsx(e,{"data-color":"primary","border-style":"solid",p:4,grow:!0,children:s},s))})]},a))]})}},w={args:{gap:4,children:r.jsxs(r.Fragment,{children:[r.jsx(e,{"data-color":"primary",p:4,show:"screen-md",children:'show="screen-md" — synlig fra md og opp'}),r.jsx(e,{p:4,"data-color":"info",hide:"screen-md",children:'hide="screen-md" — skjult fra md og opp'})]})}},qr=["Default","Horizontal","Gap","HorizontalJustifyEnd","HorizontalJustifyBetween","Spacings","Sizes","DataSize","Colors","BorderStyles","Radius","WrapAndBasis","HorizontalBreakpoints","ShowAndHide"];var v,k,H;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 2
  }
}`,...(H=(k=i.parameters)==null?void 0:k.docs)==null?void 0:H.source}}};var E,B,q;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 2,
    horizontal: true
  }
}`,...(q=(B=d.parameters)==null?void 0:B.docs)==null?void 0:q.source}}};var C,F,W;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 8
  }
}`,...(W=(F=l.parameters)==null?void 0:F.docs)==null?void 0:W.source}}};var D,A,R;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 4,
    horizontal: true,
    justify: 'end',
    align: 'center'
  }
}`,...(R=(A=p.parameters)==null?void 0:A.docs)==null?void 0:R.source}}};var V,G,J;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    children: items,
    gap: 4,
    horizontal: true,
    justify: 'between',
    align: 'center'
  }
}`,...(J=(G=u.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var P,$,L;g.parameters={...g.parameters,docs:{...(P=g.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(L=($=g.parameters)==null?void 0:$.docs)==null?void 0:L.source}}};var O,T,_;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(_=(T=m.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};var I,K,M;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(M=(K=h.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};var N,Q,U;f.parameters={...f.parameters,docs:{...(N=f.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(U=(Q=f.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var X,Y,Z;S.parameters={...S.parameters,docs:{...(X=S.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    gap: 4,
    horizontal: true,
    wrap: true,
    children: surfaceBorderStyles.map(borderStyle => <Surface key={borderStyle} data-color="neutral" border-style={borderStyle} p={6} radius="lg">
        {borderStyle}
      </Surface>)
  }
}`,...(Z=(Y=S.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var rr,er,ar;y.parameters={...y.parameters,docs:{...(rr=y.parameters)==null?void 0:rr.docs,source:{originalSource:`{
  args: {
    gap: 4,
    horizontal: true,
    wrap: true,
    children: (['none', 'default', 'sm', 'md', 'lg', 'xl', 'full'] as const).map(radius => <Surface key={radius} data-color="primary" radius={radius} p={6} border-style="solid">
        {radius}
      </Surface>)
  }
}`,...(ar=(er=y.parameters)==null?void 0:er.docs)==null?void 0:ar.source}}};var nr,sr,or;x.parameters={...x.parameters,docs:{...(nr=x.parameters)==null?void 0:nr.docs,source:{originalSource:`{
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
}`,...(or=(sr=x.parameters)==null?void 0:sr.docs)==null?void 0:or.source}}};var tr,cr,ir,dr,lr;o.parameters={...o.parameters,docs:{...(tr=o.parameters)==null?void 0:tr.docs,source:{originalSource:`{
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
}`,...(ir=(cr=o.parameters)==null?void 0:cr.docs)==null?void 0:ir.source},description:{story:"`horizontal` kan få et brytepunkt i stedet for `true`. Da ligger barna under hverandre på smale skjermer og legger\nseg på rad fra brytepunktet og opp. Endre bredden med viewport-knappen i verktøylinja (Canvas), eller endre\nstørrelsen på nettleservinduet. Brytepunktene følger bredden på vinduet (her: forhåndsvisningen), ikke på containeren.",...(lr=(dr=o.parameters)==null?void 0:dr.docs)==null?void 0:lr.description}}};var pr,ur,gr;w.parameters={...w.parameters,docs:{...(pr=w.parameters)==null?void 0:pr.docs,source:{originalSource:`{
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
}`,...(gr=(ur=w.parameters)==null?void 0:ur.docs)==null?void 0:gr.source}}};export{S as BorderStyles,f as Colors,h as DataSize,i as Default,l as Gap,d as Horizontal,o as HorizontalBreakpoints,u as HorizontalJustifyBetween,p as HorizontalJustifyEnd,y as Radius,w as ShowAndHide,m as Sizes,g as Spacings,x as WrapAndBasis,qr as __namedExportsOrder,Br as default};
