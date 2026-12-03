import{aW as a,r as h,j as e,ax as m,P as D,ah as W,aF as L,aG as N,d as p}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const A={title:"Components/Form/Search",component:a,tags:["autodocs","kyv"],parameters:{docs:{description:{component:"Søkefelt med tømmeknapp og søkeknapp. Designsystemet fjerner sin `Search` i neste major-versjon ([les mer](https://designsystemet.no/en/blog/search-is-being-removed-what-should-you-do)), så Styrbord har sin egen med samme API. `Search.Clear` tømmer bare søkefeltet, ikke resten av skjemaet, og fungerer også når feltet er kontrollert."}}}},n=r=>e.jsxs(a,{...r,children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]}),t=()=>e.jsx(p,{horizontal:!0,wrap:!0,align:"center",justify:"between",gap:"4",width:"full",children:e.jsx(p,{width:"fit",children:e.jsx("form",{onSubmit:r=>r.preventDefault(),children:e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk etter saksbehandler",placeholder:"Søk..."}),e.jsx(a.Clear,{})]})})})}),s=()=>{const[r,c]=h.useState("");return e.jsxs(e.Fragment,{children:[e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk",value:r,onChange:u=>c(u.target.value)}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]}),e.jsx(m,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(D,{style:{margin:"var(--ds-size-2) 0"},children:["Du har skrevet inn: ",r]}),e.jsx(W,{onClick:()=>c("Pizza"),children:"Jeg vil ha Pizza"})]})},o=()=>e.jsxs(e.Fragment,{children:[e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{})]}),e.jsx(m,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]}),e.jsx(m,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{variant:"outline"})]})]}),l=()=>e.jsxs(L,{children:[e.jsx(N,{children:"Søk etter katter"}),e.jsxs(a,{children:[e.jsx(a.Input,{name:"cat-search"}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]})]}),i=()=>{const[r,c]=h.useState(""),[u,T]=h.useState("");return e.jsxs(e.Fragment,{children:[e.jsx("form",{onSubmit:d=>{d.preventDefault(),T(r)},children:e.jsxs(a,{children:[e.jsx(a.Input,{"aria-label":"Søk",value:r,onChange:d=>c(d.target.value)}),e.jsx(a.Clear,{}),e.jsx(a.Button,{})]})}),e.jsxs(D,{"data-size":"md",style:{marginTop:"var(--ds-size-2)"},children:["Submitted value: ",u]})]})};n.__docgenInfo={description:"",methods:[],displayName:"Preview"};t.__docgenInfo={description:"",methods:[],displayName:"WithPlaceholder"};s.__docgenInfo={description:"",methods:[],displayName:"Controlled"};o.__docgenInfo={description:"",methods:[],displayName:"Variants"};l.__docgenInfo={description:"",methods:[],displayName:"WithLabel"};i.__docgenInfo={description:"",methods:[],displayName:"Form"};const G=["Preview","WithPlaceholder","Controlled","Variants","WithLabel","Form"];var S,x,g;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`args => <Search {...args}>
    <Search.Input aria-label="Søk" />
    <Search.Clear />
    <Search.Button />
  </Search>`,...(g=(x=n.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var j,v,b;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`() => <Surface horizontal wrap align="center" justify="between" gap="4" width="full">
    <Surface width="fit">
      <form onSubmit={e => e.preventDefault()}>
        <Search>
          <Search.Input aria-label="Søk etter saksbehandler" placeholder="Søk..." />
          <Search.Clear />
        </Search>
      </form>
    </Surface>
  </Surface>`,...(b=(v=t.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var k,f,C;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`() => {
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
}`,...(C=(f=s.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var y,I,z;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`() => <>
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
  </>`,...(z=(I=o.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var F,P,V;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`() => <Field>
    <Label>Søk etter katter</Label>
    <Search>
      <Search.Input name="cat-search" />
      <Search.Clear />
      <Search.Button />
    </Search>
  </Field>`,...(V=(P=l.parameters)==null?void 0:P.docs)==null?void 0:V.source}}};var B,_,w;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`() => {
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
}`,...(w=(_=i.parameters)==null?void 0:_.docs)==null?void 0:w.source}}};export{s as Controlled,i as Form,n as Preview,o as Variants,l as WithLabel,t as WithPlaceholder,G as __namedExportsOrder,A as default};
