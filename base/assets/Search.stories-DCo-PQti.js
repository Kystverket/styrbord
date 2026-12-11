var L=Object.defineProperty;var r=(n,t)=>L(n,"name",{value:t,configurable:!0});import{aW as a,r as m,j as e,ax as p,P as T,ah as N,aF as E,aG as J,d as S}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const O={title:"Komponenter/Skjema/Search",component:a,tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Søkefelt med tømmeknapp og søkeknapp. Designsystemet fjerner sin `Search` i neste major-versjon ([les mer](https://designsystemet.no/en/blog/search-is-being-removed-what-should-you-do)), så Styrbord har sin egen med samme API. `Search.Clear` tømmer bare søkefeltet, ikke resten av skjemaet, og fungerer også når feltet er kontrollert."}}}},s=r(n=>e.jsxs(a,{...n,children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]}),"Preview"),o=r(()=>e.jsx(S,{horizontal:!0,wrap:!0,align:"center",justify:"between",gap:"4",width:"full",children:e.jsx(S,{width:"fit",children:e.jsx("form",{onSubmit:r(n=>n.preventDefault(),"onSubmit"),children:e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk etter saksbehandler",placeholder:"Søk..."}),e.jsx(a.Clear,{})]})})})}),"WithPlaceholder"),l=r(()=>{const[n,t]=m.useState("");return e.jsxs(e.Fragment,{children:[e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk",value:n,onChange:r(d=>t(d.target.value),"onChange")}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]}),e.jsx(p,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(T,{style:{margin:"var(--ds-size-2) 0"},children:["Du har skrevet inn: ",n]}),e.jsx(N,{onClick:r(()=>t("Pizza"),"onClick"),children:"Jeg vil ha Pizza"})]})},"Controlled"),i=r(()=>e.jsxs(e.Fragment,{children:[e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{})]}),e.jsx(p,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]}),e.jsx(p,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{variant:"outline"})]})]}),"Variants"),c=r(()=>e.jsxs(E,{children:[e.jsx(J,{children:"Søk etter katter"}),e.jsxs(a,{children:[e.jsx(a.Input,{name:"cat-search"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]})]}),"WithLabel"),u=r(()=>{const[n,t]=m.useState(""),[d,W]=m.useState("");return e.jsxs(e.Fragment,{children:[e.jsx("form",{onSubmit:r(h=>{h.preventDefault(),W(n)},"onSubmit"),children:e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk",value:n,onChange:r(h=>t(h.target.value),"onChange")}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]})}),e.jsxs(T,{"data-size":"md",style:{marginTop:"var(--ds-size-2)"},children:["Submitted value: ",d]})]})},"Form");s.__docgenInfo={description:"",methods:[],displayName:"Preview"};o.__docgenInfo={description:"",methods:[],displayName:"WithPlaceholder"};l.__docgenInfo={description:"",methods:[],displayName:"Controlled"};i.__docgenInfo={description:"",methods:[],displayName:"Variants"};c.__docgenInfo={description:"",methods:[],displayName:"WithLabel"};u.__docgenInfo={description:"",methods:[],displayName:"Form"};const R=["Preview","WithPlaceholder","Controlled","Variants","WithLabel","Form"];var x,g,j;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`args => <Search {...args}>
    <Search.Input aria-label="Søk" />
    <Search.Clear />
    <Search.Button />
  </Search>`,...(j=(g=s.parameters)==null?void 0:g.docs)==null?void 0:j.source}}};var v,b,k;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`() => <Surface horizontal wrap align="center" justify="between" gap="4" width="full">
    <Surface width="fit">
      <form onSubmit={e => e.preventDefault()}>
        <Search>
          <Search.Input aria-label="Søk etter saksbehandler" placeholder="Søk..." />
          <Search.Clear />
        </Search>
      </form>
    </Surface>
  </Surface>`,...(k=(b=o.parameters)==null?void 0:b.docs)==null?void 0:k.source}}};var f,C,y;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`() => {
  const [value, setValue] = useState('');
  return <>
      <Search>
        <Search.Input aria-label="Søk" value={value} onChange={e => setValue(e.target.value)} />
        <Search.Clear />
        <Search.Button />
      </Search>

      <Divider style={{
      marginTop: 'var(--ds-size-4)'
    }} />

      <Paragraph style={{
      margin: 'var(--ds-size-2) 0'
    }}>Du har skrevet inn: {value}</Paragraph>
      <Button onClick={() => setValue('Pizza')}>Jeg vil ha Pizza</Button>
    </>;
}`,...(y=(C=l.parameters)==null?void 0:C.docs)==null?void 0:y.source}}};var I,z,F;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`() => <>
    <Search>
      <Search.Input aria-label="Søk" />
      <Search.Clear />
    </Search>

    <Divider style={{
    marginTop: 'var(--ds-size-4)'
  }} />

    <Search>
      <Search.Input aria-label="Søk" />
      <Search.Clear />
      <Search.Button />
    </Search>

    <Divider style={{
    marginTop: 'var(--ds-size-4)'
  }} />

    <Search>
      <Search.Input aria-label="Søk" />
      <Search.Clear />
      <Search.Button variant="outline" />
    </Search>
  </>`,...(F=(z=i.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};var P,V,B;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`() => <Field>
    <Label>Søk etter katter</Label>
    <Search>
      <Search.Input name="cat-search" />
      <Search.Clear />
      <Search.Button />
    </Search>
  </Field>`,...(B=(V=c.parameters)==null?void 0:V.docs)==null?void 0:B.source}}};var _,w,D;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`() => {
  const [value, setValue] = useState('');
  const [submittedValue, setSubmittedValue] = useState('');
  return <>
      <form onSubmit={e => {
      // Prevent navigation from Storybook
      e.preventDefault();
      setSubmittedValue(value);
    }}>
        <Search>
          <Search.Input aria-label="Søk" value={value} onChange={e => setValue(e.target.value)} />
          <Search.Clear />
          <Search.Button />
        </Search>
      </form>

      <Paragraph data-size="md" style={{
      marginTop: 'var(--ds-size-2)'
    }}>
        Submitted value: {submittedValue}
      </Paragraph>
    </>;
}`,...(D=(w=u.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};export{l as Controlled,u as Form,s as Preview,i as Variants,c as WithLabel,o as WithPlaceholder,R as __namedExportsOrder,O as default};
