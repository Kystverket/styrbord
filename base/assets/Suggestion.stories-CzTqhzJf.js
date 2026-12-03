import{aY as n,r as T,j as e,ax as D,P as B,ah as P,aZ as I}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const u=()=>e.jsx(I,{title:"Under utvikling","data-color":"warning",text:"Komponenten er fortsatt under utvikling og kan endre seg.",style:{marginBottom:"var(--ds-size-6)"}}),k={title:"Components/Form/Suggestion",component:n,tags:["autodocs","ds-override"],args:{label:"",error:""},parameters:{docs:{description:{component:`**USE AT YOUR OWN RISK**

[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/suggestion/overview)`}}}},a={args:{label:"Velg en destinasjon"},render:r=>{const s=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"];return e.jsxs(e.Fragment,{children:[e.jsx(u,{}),e.jsxs(n,{...r,children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff"}),s.map(t=>e.jsxs(n.Option,{label:t,value:t,children:[t,e.jsx("div",{children:"Kommune"})]},t))]})]})]})}},i={args:{label:"Velg en destinasjon",multiple:!0},render:r=>{const s=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"];return e.jsxs(e.Fragment,{children:[e.jsx(u,{}),e.jsxs(n,{...r,children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff"}),s.map(t=>e.jsx(n.Option,{children:t},t))]})]})]})}},l={args:{label:"Velg destinasjoner",multiple:!0},render:function(s){const t=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"],O=s,[d,m]=T.useState(["Oslo"]);return e.jsxs(e.Fragment,{children:[e.jsx(u,{}),e.jsxs(n,{...O,selected:d,onSelectedChange:o=>m(o.map(f=>f.value)),children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff"}),t.map(o=>e.jsxs(n.Option,{label:o,value:o,children:[o,e.jsx("div",{children:"Kommune"})]},o))]})]}),e.jsx(D,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(B,{style:{margin:"var(--ds-size-2) 0"},children:["Valgte reisemål: ",d.join(", ")]}),e.jsx(P,{onClick:()=>{m(["Sogndal","Stavanger"])},children:"Sett reisemål til Sogndal, Stavanger"})]})}},g={args:{label:"Velg destinasjon",creatable:!0,multiple:!0},render:r=>{const s=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"];return e.jsxs(e.Fragment,{children:[e.jsx(u,{}),e.jsxs(n,{...r,children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff, trykk enter for å legge til"}),s.map(t=>e.jsx(n.Option,{children:t},t))]})]})]})}},_=["Preview","Multiple","ControlledMultiple","Creatable"];var c,p,S;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: 'Velg en destinasjon'
  },
  render: args => {
    const DATA_PLACES = ['Sogndal', 'Oslo', 'Brønnøysund', 'Stavanger', 'Trondheim', 'Bergen', 'Lillestrøm'];
    return <>
        <DevelopmentNotice />
        <Suggestion {...args}>
          <Suggestion.Input />
          <Suggestion.Clear />
          <Suggestion.List>
            <Suggestion.Empty>Ingen treff</Suggestion.Empty>
            {DATA_PLACES.map(place => <Suggestion.Option key={place} label={place} value={place}>
                {place}
                <div>Kommune</div>
              </Suggestion.Option>)}
          </Suggestion.List>
        </Suggestion>
      </>;
  }
}`,...(S=(p=a.parameters)==null?void 0:p.docs)==null?void 0:S.source}}};var x,j,v;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: 'Velg en destinasjon',
    multiple: true
  },
  render: args => {
    const DATA_PLACES = ['Sogndal', 'Oslo', 'Brønnøysund', 'Stavanger', 'Trondheim', 'Bergen', 'Lillestrøm'];
    return <>
        <DevelopmentNotice />
        <Suggestion {...args}>
          <Suggestion.Input />
          <Suggestion.Clear />
          <Suggestion.List>
            <Suggestion.Empty>Ingen treff</Suggestion.Empty>
            {DATA_PLACES.map(place => <Suggestion.Option key={place}>{place}</Suggestion.Option>)}
          </Suggestion.List>
        </Suggestion>
      </>;
  }
}`,...(v=(j=i.parameters)==null?void 0:j.docs)==null?void 0:v.source}}};var A,h,y;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    label: 'Velg destinasjoner',
    multiple: true
  },
  render: function Render(args) {
    const DATA_PLACES = ['Sogndal', 'Oslo', 'Brønnøysund', 'Stavanger', 'Trondheim', 'Bergen', 'Lillestrøm'];
    const multipleArgs = args as MultipleSuggestionProps;
    const [selected, setSelected] = useState<string[]>(['Oslo']);
    return <>
        <DevelopmentNotice />
        <Suggestion {...multipleArgs} selected={selected} onSelectedChange={(items: SuggestionItem[]) => setSelected(items.map(item => item.value))}>
          <Suggestion.Input />
          <Suggestion.Clear />
          <Suggestion.List>
            <Suggestion.Empty>Ingen treff</Suggestion.Empty>
            {DATA_PLACES.map(place => <Suggestion.Option key={place} label={place} value={place}>
                {place}
                <div>Kommune</div>
              </Suggestion.Option>)}
          </Suggestion.List>
        </Suggestion>
        <Divider style={{
        marginTop: 'var(--ds-size-4)'
      }} />

        <Paragraph style={{
        margin: 'var(--ds-size-2) 0'
      }}>Valgte reisemål: {selected.join(', ')}</Paragraph>

        <Button onClick={() => {
        setSelected(['Sogndal', 'Stavanger']);
      }}>
          Sett reisemål til Sogndal, Stavanger
        </Button>
      </>;
  }
}`,...(y=(h=l.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var L,E,C;g.parameters={...g.parameters,docs:{...(L=g.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    label: 'Velg destinasjon',
    creatable: true,
    multiple: true
  },
  render: args => {
    const DATA_PLACES = ['Sogndal', 'Oslo', 'Brønnøysund', 'Stavanger', 'Trondheim', 'Bergen', 'Lillestrøm'];
    return <>
        <DevelopmentNotice />
        <Suggestion {...args}>
          <Suggestion.Input />
          <Suggestion.Clear />
          <Suggestion.List>
            <Suggestion.Empty>Ingen treff, trykk enter for å legge til</Suggestion.Empty>
            {DATA_PLACES.map(place => <Suggestion.Option key={place}>{place}</Suggestion.Option>)}
          </Suggestion.List>
        </Suggestion>
      </>;
  }
}`,...(C=(E=g.parameters)==null?void 0:E.docs)==null?void 0:C.source}}};export{l as ControlledMultiple,g as Creatable,i as Multiple,a as Preview,_ as __namedExportsOrder,k as default};
