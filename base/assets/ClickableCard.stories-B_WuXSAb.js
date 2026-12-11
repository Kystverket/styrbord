var F=Object.defineProperty;var s=(i,a)=>F(i,"name",{value:a,configurable:!0});import{b as D,s as M,S as N,bj as r,j as e,d as l,P as p,r as E}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const W={title:"Komponenter/Datavisning/ClickableCard",component:r,decorators:[N],tags:["autodocs","kyv"],argTypes:{"data-color-variant":{options:["base","tinted"],control:{type:"radio"}},"data-color":{options:[...D,...M],control:{type:"radio"}},headingLevel:{options:[1,2,3,4,5,6],control:{type:"select"}},icon:{control:{type:"text"}},"data-size":{options:["sm","md","lg"],control:{type:"radio"}}}},d={args:{heading:"Card title",description:"Lorem ipsum dolor mit amet.",icon:"anchor",chevron:!0,"border-style":"solid","data-color-variant":"base","data-color":"neutral",onClick:s(()=>alert("Clicked!"),"onClick")}},t=s(()=>{const i=[{label:"Liten","data-size":"sm"},{label:"Middels","data-size":"md"},{label:"Stor","data-size":"lg"}];return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:i.map(a=>e.jsxs(E.Fragment,{children:[e.jsx(r,{heading:a.label,description:"Most provide as with carried business are much better more the perfected designer. Writing slightly explain desk unable at supposedly about this.",icon:"anchor",chevron:!0,"border-style":"solid","data-size":a["data-size"]}),e.jsx(r,{heading:a.label,icon:"article",chevron:!0,"border-style":"solid","data-size":a["data-size"]})]},a["data-size"]))})},"Sizes");t.storyName="Størrelser";const n=s(()=>{const i=[{label:"Neutral, default",color:"neutral",variant:"base"},{label:"Main, default",color:"primary",variant:"base"},{label:"Neutral, tinted",color:"neutral",variant:"tinted"},{label:"Main, tinted",color:"primary",variant:"tinted"},{label:"Lyng, tinted",color:"lyng",variant:"tinted"},{label:"Gress, tinted",color:"gress",variant:"tinted"}];return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:i.map(a=>e.jsx(r,{heading:a.label,description:"Most provide as with carried business are much better more the perfected designer. Writing slightly explain desk unable at supposedly about this.",icon:"anchor",chevron:!0,"border-style":"solid","data-color":a.color,"data-color-variant":a.variant},`${a.color}-${a.variant}`))})},"ColorVariants");n.storyName="Farge og variant";const o=s(()=>e.jsxs("div",{style:{maxWidth:"500px",padding:"24px",display:"flex",flexDirection:"column",gap:"32px"},children:[e.jsxs(l,{gap:4,children:[e.jsx(r,{heading:"Forespørsel om nautisk vurdering",icon:"picture_as_pdf",chevron:!0,"data-size":"sm","data-color-variant":"base","data-color":"neutral"}),e.jsx(r,{heading:"Forespørsel om nautisk vurdering",icon:"picture_as_pdf",chevron:!0,"data-color-variant":"tinted","data-color":"neutral"}),e.jsx(r,{heading:"Forespørsel om nautisk vurdering",icon:"picture_as_pdf",chevron:!0,"data-color-variant":"base","data-color":"primary"}),e.jsx(r,{heading:"Forespørsel om nautisk vurdering",icon:"picture_as_pdf",chevron:!0,"data-size":"sm","data-color-variant":"tinted","data-color":"primary"})]}),e.jsxs(l,{gap:2,children:[e.jsx(p,{"data-size":"sm",children:"Alle elementer skrudd på"}),e.jsx(l,{width:"fit",children:e.jsx(r,{heading:"Card title",description:"Most provide as with carried business are much better more the perfected designer. Writing slightly explain desk unable at supposedly about this.",icon:"anchor",chevron:!0,"border-style":"solid","data-color-variant":"base","data-color":"neutral",children:e.jsxs(l,{align:"center",justify:"center",gap:1,px:3,py:6,radius:"lg","border-style":"dashed","data-color":"neutral","data-color-variant":"subtle",children:[e.jsx(p,{"data-size":"sm","data-weight":"medium",children:"Slot"}),e.jsx(p,{"data-size":"xs","data-color-variant":"subtle",children:"Erstatt med eget innhold"})]})})})]})]}),"Eksempel");o.storyName="Eksempel";const c={args:{heading:"Gå til designsystemet",description:"Åpner lenken i ny fane.",icon:"anchor",chevron:!0,"border-style":"solid","data-color-variant":"tinted","data-color":"primary",href:"https://designsystemet.no",target:"_blank",rel:"noopener noreferrer"},storyName:"Som lenke (href)"};t.__docgenInfo={description:"",methods:[],displayName:"Sizes"};n.__docgenInfo={description:"",methods:[],displayName:"ColorVariants"};o.__docgenInfo={description:"",methods:[],displayName:"Eksempel"};const A=["Default","Sizes","ColorVariants","Eksempel","AsLink"];var u,m,h;d.parameters={...d.parameters,docs:{...(u=d.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    heading: 'Card title',
    description: 'Lorem ipsum dolor mit amet.',
    icon: 'anchor',
    chevron: true,
    'border-style': 'solid',
    'data-color-variant': 'base',
    'data-color': 'neutral',
    onClick: () => alert('Clicked!')
  }
}`,...(h=(m=d.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var g,b,v;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`() => {
  const combos: {
    label: string;
    'data-size': 'sm' | 'md' | 'lg';
  }[] = [{
    label: 'Liten',
    'data-size': 'sm'
  }, {
    label: 'Middels',
    'data-size': 'md'
  }, {
    label: 'Stor',
    'data-size': 'lg'
  }];
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  }}>
      {combos.map(c => <Fragment key={c['data-size']}>
          <ClickableCard heading={c.label} description="Most provide as with carried business are much better more the perfected designer. Writing slightly explain desk unable at supposedly about this." icon="anchor" chevron border-style="solid" data-size={c['data-size']} />
          <ClickableCard heading={c.label} icon="article" chevron border-style="solid" data-size={c['data-size']} />
        </Fragment>)}
    </div>;
}`,...(v=(b=t.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var y,x,f;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`() => {
  const combos: {
    label: string;
    color: DataColor;
    variant: DataColorVariant;
  }[] = [{
    label: 'Neutral, default',
    color: 'neutral',
    variant: 'base'
  }, {
    label: 'Main, default',
    color: 'primary',
    variant: 'base'
  }, {
    label: 'Neutral, tinted',
    color: 'neutral',
    variant: 'tinted'
  }, {
    label: 'Main, tinted',
    color: 'primary',
    variant: 'tinted'
  }, {
    label: 'Lyng, tinted',
    color: 'lyng',
    variant: 'tinted'
  }, {
    label: 'Gress, tinted',
    color: 'gress',
    variant: 'tinted'
  }];
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  }}>
      {combos.map(c => <ClickableCard key={\`\${c.color}-\${c.variant}\`} heading={c.label} description="Most provide as with carried business are much better more the perfected designer. Writing slightly explain desk unable at supposedly about this." icon="anchor" chevron border-style="solid" data-color={c.color} data-color-variant={c.variant} />)}
    </div>;
}`,...(f=(x=n.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var k,C,z;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`() => {
  return <div style={{
    maxWidth: '500px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px'
  }}>
      <Surface gap={4}>
        <ClickableCard heading="Forespørsel om nautisk vurdering" icon="picture_as_pdf" chevron data-size="sm" data-color-variant="base" data-color="neutral" />
        <ClickableCard heading="Forespørsel om nautisk vurdering" icon="picture_as_pdf" chevron data-color-variant="tinted" data-color="neutral" />
        <ClickableCard heading="Forespørsel om nautisk vurdering" icon="picture_as_pdf" chevron data-color-variant="base" data-color="primary" />
        <ClickableCard heading="Forespørsel om nautisk vurdering" icon="picture_as_pdf" chevron data-size="sm" data-color-variant="tinted" data-color="primary" />
      </Surface>

      <Surface gap={2}>
        <Paragraph data-size="sm">Alle elementer skrudd på</Paragraph>
        <Surface width="fit">
          <ClickableCard heading="Card title" description="Most provide as with carried business are much better more the perfected designer. Writing slightly explain desk unable at supposedly about this." icon="anchor" chevron border-style="solid" data-color-variant="base" data-color="neutral">
            <Surface align="center" justify="center" gap={1} px={3} py={6} radius="lg" border-style="dashed" data-color="neutral" data-color-variant="subtle">
              <Paragraph data-size="sm" data-weight="medium">
                Slot
              </Paragraph>
              <Paragraph data-size="xs" data-color-variant="subtle">
                Erstatt med eget innhold
              </Paragraph>
            </Surface>
          </ClickableCard>
        </Surface>
      </Surface>
    </div>;
}`,...(z=(C=o.parameters)==null?void 0:C.docs)==null?void 0:z.source}}};var S,_,j;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    heading: 'Gå til designsystemet',
    description: 'Åpner lenken i ny fane.',
    icon: 'anchor',
    chevron: true,
    'border-style': 'solid',
    'data-color-variant': 'tinted',
    'data-color': 'primary',
    href: 'https://designsystemet.no',
    target: '_blank',
    rel: 'noopener noreferrer'
  },
  storyName: 'Som lenke (href)'
}`,...(j=(_=c.parameters)==null?void 0:_.docs)==null?void 0:j.source}}};export{c as AsLink,n as ColorVariants,d as Default,o as Eksempel,t as Sizes,A as __namedExportsOrder,W as default};
