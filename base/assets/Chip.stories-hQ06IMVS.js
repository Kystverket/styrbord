var L=Object.defineProperty;var s=(r,o)=>L(r,"name",{value:o,configurable:!0});import{ay as a,j as e,d as h,b as W,s as _}from"./iframe-DNDbd3_C.js";import"./preload-helper-WZGGo0DI.js";const I=[...W,..._],Q={title:"Komponenter/Skjema/Chip",component:a.Radio,tags:["autodocs","ds-override"],parameters:{customStyles:{display:"flex",gap:"var(--ds-size-2)"},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/chip/overview)"}}}},t={render:s(r=>e.jsx(a.Radio,{...r,children:"Nynorsk"}),"render"),args:{name:"preview",value:"nynorsk",defaultChecked:!0}},i={render:s(()=>e.jsxs(h,{gap:4,align:"start",children:[e.jsx(a.Radio,{name:"types",value:"radio",defaultChecked:!0,children:"Radio"}),e.jsx(a.Checkbox,{name:"types-checkbox",value:"checkbox",defaultChecked:!0,children:"Checkbox"}),e.jsx(a.Removable,{"aria-label":"Slett Removable",children:"Removable"}),e.jsx(a.Button,{children:"Button"})]}),"render")},c={render:s(()=>e.jsxs(h,{gap:2,children:[e.jsx(a.Radio,{"data-size":"sm",name:"sizes",value:"sm",defaultChecked:!0,children:"Nynorsk SM"}),e.jsx(a.Radio,{"data-size":"md",name:"sizes",value:"md",children:"Nynorsk MD"}),e.jsx(a.Radio,{"data-size":"lg",name:"sizes",value:"lg",children:"Nynorsk LG"})]}),"render")},d={render:s(()=>e.jsx(h,{gap:2,children:I.map(r=>e.jsx(a.Checkbox,{"data-color":r,name:"colors",value:r,defaultChecked:!0,children:r},r))}),"render"),parameters:{customStyles:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"var(--ds-size-2)",width:"100%"}}},l={render:s(r=>e.jsx(a.Checkbox,{...r,children:"Nynorsk"}),"render")},p={render:s(r=>e.jsx(a.Removable,{...r,children:"Norge"}),"render"),args:{"aria-label":"Slett Norge"}},m={render:s(r=>e.jsx(a.Button,{...r,children:"Tøm alle filtre"}),"render"),parameters:{customStyles:{flexWrap:"wrap",justifyContent:"center"}}},n={render:s(()=>{const r=["Fisk","Skalldyr","Tang"];return e.jsx(h,{horizontal:!0,gap:2,children:r.map((o,H)=>e.jsxs(a.Checkbox,{name:"kategori",value:o,defaultChecked:H===0,children:["Kategori: ",o]},o))})},"render")},U=["Preview","Types","Sizes","Colors","Checkbox","Removable","Button","ValgtHolderBredden"];var u,C,k;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => <Chip.Radio {...args}>Nynorsk</Chip.Radio>,
  args: {
    name: 'preview',
    value: 'nynorsk',
    defaultChecked: true
  }
}`,...(k=(C=t.parameters)==null?void 0:C.docs)==null?void 0:k.source}}};var g,b,x;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(x=(b=i.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var y,v,f;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(f=(v=c.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var S,R,j;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(j=(R=d.parameters)==null?void 0:R.docs)==null?void 0:j.source}}};var z,B,N;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: args => <Chip.Checkbox {...args}>Nynorsk</Chip.Checkbox>
} satisfies StoryObj<typeof Chip.Checkbox>`,...(N=(B=l.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var w,T,D;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <Chip.Removable {...args}>Norge</Chip.Removable>,
  args: {
    'aria-label': 'Slett Norge'
  }
} satisfies StoryObj<typeof Chip.Removable>`,...(D=(T=p.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};var F,K,M;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: args => <Chip.Button {...args}>Tøm alle filtre</Chip.Button>,
  parameters: {
    customStyles: {
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }
} satisfies StoryObj<typeof Chip.Button>`,...(M=(K=m.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};var O,P,V,E,G;n.parameters={...n.parameters,docs:{...(O=n.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => {
    const kategorier = ['Fisk', 'Skalldyr', 'Tang'];
    return <Surface horizontal gap={2}>
        {kategorier.map((navn, i) => <Chip.Checkbox key={navn} name="kategori" value={navn} defaultChecked={i === 0}>
            Kategori: {navn}
          </Chip.Checkbox>)}
      </Surface>;
  }
}`,...(V=(P=n.parameters)==null?void 0:P.docs)==null?void 0:V.source},description:{story:"Valgt chip har tykkere tekst, men samme bredde: chipen holder av plassen. Tekst og variabler kan\nblandes (`Kategori: {navn}`). Ikoner, tall og `Badge` hører ikke hjemme i en chip.",...(G=(E=n.parameters)==null?void 0:E.docs)==null?void 0:G.description}}};export{m as Button,l as Checkbox,d as Colors,t as Preview,p as Removable,c as Sizes,i as Types,n as ValgtHolderBredden,U as __namedExportsOrder,Q as default};
