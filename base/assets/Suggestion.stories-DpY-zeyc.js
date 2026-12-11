var B=Object.defineProperty;var o=(r,s)=>B(r,"name",{value:s,configurable:!0});import{aY as n,r as D,j as e,ax as P,P as b,ah as I,aZ as k}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const d=o(()=>e.jsx(k,{title:"Under utvikling","data-color":"warning",text:"Komponenten er fortsatt under utvikling og kan endre seg.",style:{marginBottom:"var(--ds-size-6)"}}),"DevelopmentNotice"),K={title:"Komponenter/Skjema/Suggestion",component:n,tags:["autodocs","ds-override"],args:{label:"",error:""},parameters:{docs:{description:{component:`**Bruk på eget ansvar**

[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/suggestion/overview)`}}}},i={args:{label:"Velg en destinasjon"},render:o(r=>{const s=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"];return e.jsxs(e.Fragment,{children:[e.jsx(d,{}),e.jsxs(n,{...r,children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff"}),s.map(t=>e.jsxs(n.Option,{label:t,value:t,children:[t,e.jsx("div",{children:"Kommune"})]},t))]})]})]})},"render")},l={args:{label:"Velg en destinasjon",multiple:!0},render:o(r=>{const s=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"];return e.jsxs(e.Fragment,{children:[e.jsx(d,{}),e.jsxs(n,{...r,children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff"}),s.map(t=>e.jsx(n.Option,{children:t},t))]})]})]})},"render")},g={args:{label:"Velg destinasjoner",multiple:!0},render:o(function(s){const t=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"],O=s,[m,c]=D.useState(["Oslo"]);return e.jsxs(e.Fragment,{children:[e.jsx(d,{}),e.jsxs(n,{...O,selected:m,onSelectedChange:o(a=>c(a.map(T=>T.value)),"onSelectedChange"),children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff"}),t.map(a=>e.jsxs(n.Option,{label:a,value:a,children:[a,e.jsx("div",{children:"Kommune"})]},a))]})]}),e.jsx(P,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(b,{style:{margin:"var(--ds-size-2) 0"},children:["Valgte reisemål: ",m.join(", ")]}),e.jsx(I,{onClick:o(()=>{c(["Sogndal","Stavanger"])},"onClick"),children:"Sett reisemål til Sogndal, Stavanger"})]})},"Render")},u={args:{label:"Velg destinasjon",creatable:!0,multiple:!0},render:o(r=>{const s=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"];return e.jsxs(e.Fragment,{children:[e.jsx(d,{}),e.jsxs(n,{...r,children:[e.jsx(n.Input,{}),e.jsx(n.Clear,{}),e.jsxs(n.List,{children:[e.jsx(n.Empty,{children:"Ingen treff, trykk enter for å legge til"}),s.map(t=>e.jsx(n.Option,{children:t},t))]})]})]})},"render")},z=["Preview","Multiple","ControlledMultiple","Creatable"];var p,S,x;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(x=(S=i.parameters)==null?void 0:S.docs)==null?void 0:x.source}}};var j,v,A;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(A=(v=l.parameters)==null?void 0:v.docs)==null?void 0:A.source}}};var h,y,L;g.parameters={...g.parameters,docs:{...(h=g.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(L=(y=g.parameters)==null?void 0:y.docs)==null?void 0:L.source}}};var E,C,f;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(f=(C=u.parameters)==null?void 0:C.docs)==null?void 0:f.source}}};export{g as ControlledMultiple,u as Creatable,l as Multiple,i as Preview,z as __namedExportsOrder,K as default};
