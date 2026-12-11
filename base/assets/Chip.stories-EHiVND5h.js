var P=Object.defineProperty;var s=(a,O)=>P(a,"name",{value:O,configurable:!0});import{ay as r,j as e,d as p,b as E,s as G}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const L=[...E,...G],K={title:"Komponenter/Skjema/Chip",component:r.Radio,tags:["autodocs","ds"],parameters:{customStyles:{display:"flex",gap:"var(--ds-size-2)"},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/chip/overview)"}}}},o={render:s(a=>e.jsx(r.Radio,{...a,children:"Nynorsk"}),"render"),args:{name:"preview",value:"nynorsk",defaultChecked:!0}},n={render:s(()=>e.jsxs(p,{gap:4,align:"start",children:[e.jsx(r.Radio,{name:"types",value:"radio",defaultChecked:!0,children:"Radio"}),e.jsx(r.Checkbox,{name:"types-checkbox",value:"checkbox",defaultChecked:!0,children:"Checkbox"}),e.jsx(r.Removable,{"aria-label":"Slett Removable",children:"Removable"}),e.jsx(r.Button,{children:"Button"})]}),"render")},t={render:s(()=>e.jsxs(p,{gap:2,children:[e.jsx(r.Radio,{"data-size":"sm",name:"sizes",value:"sm",defaultChecked:!0,children:"Nynorsk SM"}),e.jsx(r.Radio,{"data-size":"md",name:"sizes",value:"md",children:"Nynorsk MD"}),e.jsx(r.Radio,{"data-size":"lg",name:"sizes",value:"lg",children:"Nynorsk LG"})]}),"render")},i={render:s(()=>e.jsx(p,{gap:2,children:L.map(a=>e.jsx(r.Checkbox,{"data-color":a,name:"colors",value:a,defaultChecked:!0,children:a},a))}),"render"),parameters:{customStyles:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"var(--ds-size-2)",width:"100%"}}},c={render:s(a=>e.jsx(r.Checkbox,{...a,children:"Nynorsk"}),"render")},d={render:s(a=>e.jsx(r.Removable,{...a,children:"Norge"}),"render"),args:{"aria-label":"Slett Norge"}},l={render:s(a=>e.jsx(r.Button,{...a,children:"Tøm alle filtre"}),"render"),parameters:{customStyles:{flexWrap:"wrap",justifyContent:"center"}}},q=["Preview","Types","Sizes","Colors","Checkbox","Removable","Button"];var m,u,h;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <Chip.Radio {...args}>Nynorsk</Chip.Radio>,
  args: {
    name: 'preview',
    value: 'nynorsk',
    defaultChecked: true
  }
}`,...(h=(u=o.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var C,g,k;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(k=(g=n.parameters)==null?void 0:g.docs)==null?void 0:k.source}}};var b,x,y;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(y=(x=t.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var v,f,R;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(R=(f=i.parameters)==null?void 0:f.docs)==null?void 0:R.source}}};var S,j,z;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <Chip.Checkbox {...args}>Nynorsk</Chip.Checkbox>
} satisfies StoryObj<typeof Chip.Checkbox>`,...(z=(j=c.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var N,B,w;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: args => <Chip.Removable {...args}>Norge</Chip.Removable>,
  args: {
    'aria-label': 'Slett Norge'
  }
} satisfies StoryObj<typeof Chip.Removable>`,...(w=(B=d.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var T,D,M;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => <Chip.Button {...args}>Tøm alle filtre</Chip.Button>,
  parameters: {
    customStyles: {
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }
} satisfies StoryObj<typeof Chip.Button>`,...(M=(D=l.parameters)==null?void 0:D.docs)==null?void 0:M.source}}};export{l as Button,c as Checkbox,i as Colors,o as Preview,d as Removable,t as Sizes,n as Types,q as __namedExportsOrder,K as default};
