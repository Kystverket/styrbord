import{ay as a,j as e,d as l,b as M,s as O}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const P=[...M,...O],G={title:"Components/Form/Chip",component:a.Radio,tags:["autodocs","ds"],parameters:{customStyles:{display:"flex",gap:"var(--ds-size-2)"},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/chip/overview)"}}}},s={render:r=>e.jsx(a.Radio,{...r,children:"Nynorsk"}),args:{name:"preview",value:"nynorsk",defaultChecked:!0}},o={render:()=>e.jsxs(l,{gap:4,align:"start",children:[e.jsx(a.Radio,{name:"types",value:"radio",defaultChecked:!0,children:"Radio"}),e.jsx(a.Checkbox,{name:"types-checkbox",value:"checkbox",defaultChecked:!0,children:"Checkbox"}),e.jsx(a.Removable,{"aria-label":"Slett Removable",children:"Removable"}),e.jsx(a.Button,{children:"Button"})]})},n={render:()=>e.jsxs(l,{gap:2,children:[e.jsx(a.Radio,{"data-size":"sm",name:"sizes",value:"sm",defaultChecked:!0,children:"Nynorsk SM"}),e.jsx(a.Radio,{"data-size":"md",name:"sizes",value:"md",children:"Nynorsk MD"}),e.jsx(a.Radio,{"data-size":"lg",name:"sizes",value:"lg",children:"Nynorsk LG"})]})},t={render:()=>e.jsx(l,{gap:2,children:P.map(r=>e.jsx(a.Checkbox,{"data-color":r,name:"colors",value:r,defaultChecked:!0,children:r},r))}),parameters:{customStyles:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"var(--ds-size-2)",width:"100%"}}},i={render:r=>e.jsx(a.Checkbox,{...r,children:"Nynorsk"})},c={render:r=>e.jsx(a.Removable,{...r,children:"Norge"}),args:{"aria-label":"Slett Norge"}},d={render:r=>e.jsx(a.Button,{...r,children:"Tøm alle filtre"}),parameters:{customStyles:{flexWrap:"wrap",justifyContent:"center"}}},L=["Preview","Types","Sizes","Colors","Checkbox","Removable","Button"];var p,m,u;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => <Chip.Radio {...args}>Nynorsk</Chip.Radio>,
  args: {
    name: 'preview',
    value: 'nynorsk',
    defaultChecked: true
  }
}`,...(u=(m=s.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var h,C,g;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <Surface gap={4} align="start">
      <Chip.Radio name="types" value="radio" defaultChecked>
        Radio
      </Chip.Radio>
      <Chip.Checkbox name="types-checkbox" value="checkbox" defaultChecked>
        Checkbox
      </Chip.Checkbox>
      <Chip.Removable aria-label="Slett Removable">Removable</Chip.Removable>
      <Chip.Button>Button</Chip.Button>
    </Surface>
}`,...(g=(C=o.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};var k,b,x;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Surface gap={2}>
      <Chip.Radio data-size="sm" name="sizes" value="sm" defaultChecked>
        Nynorsk SM
      </Chip.Radio>
      <Chip.Radio data-size="md" name="sizes" value="md">
        Nynorsk MD
      </Chip.Radio>
      <Chip.Radio data-size="lg" name="sizes" value="lg">
        Nynorsk LG
      </Chip.Radio>
    </Surface>
}`,...(x=(b=n.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var y,v,f;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <Surface gap={2}>
      {chipColors.map(color => <Chip.Checkbox key={color} data-color={color} name="colors" value={color} defaultChecked>
          {color}
        </Chip.Checkbox>)}
    </Surface>,
  parameters: {
    customStyles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--ds-size-2)',
      width: '100%'
    }
  }
}`,...(f=(v=t.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var R,S,j;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: args => <Chip.Checkbox {...args}>Nynorsk</Chip.Checkbox>
} satisfies StoryObj<typeof Chip.Checkbox>`,...(j=(S=i.parameters)==null?void 0:S.docs)==null?void 0:j.source}}};var z,N,B;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: args => <Chip.Removable {...args}>Norge</Chip.Removable>,
  args: {
    'aria-label': 'Slett Norge'
  }
} satisfies StoryObj<typeof Chip.Removable>`,...(B=(N=c.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};var w,T,D;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <Chip.Button {...args}>Tøm alle filtre</Chip.Button>,
  parameters: {
    customStyles: {
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }
} satisfies StoryObj<typeof Chip.Button>`,...(D=(T=d.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};export{d as Button,i as Checkbox,t as Colors,s as Preview,c as Removable,n as Sizes,o as Types,L as __namedExportsOrder,G as default};
