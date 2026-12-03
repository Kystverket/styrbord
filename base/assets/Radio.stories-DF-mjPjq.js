import{aJ as a,j as e,av as n,aw as H}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const I={title:"Components/Form/Radio",component:a,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/radio/overview)"}}}},d={args:{label:"Radio",description:"Description",disabled:!1,readOnly:!1,value:"value",name:"name"}},o={args:{value:"value","aria-label":"Radio"}},i=()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Hvilken iskremsmak er best?"}),e.jsx(n.Description,{children:"Velg din favorittsmak blant alternativene."}),e.jsx(a,{label:"Vanilje",value:"vanilje",name:"icecream"}),e.jsx(a,{label:"Jordbær",description:"Jordbær er best",value:"jordbær",name:"icecream"}),e.jsx(a,{label:"Sjokolade",value:"sjokolade",name:"icecream"}),e.jsx(a,{label:"Jeg spiser ikke iskrem",value:"spiser-ikke-is",name:"icecream"})]}),r=()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Hvilken bydel bor du i?"}),e.jsx(n.Description,{children:"Trondheim er delt inn i fire bydeler"}),e.jsx(a,{label:"Østbyen",value:"ostbyen",name:"city","aria-invalid":"true"}),e.jsx(a,{label:"Lerkendal",value:"lerkendal",name:"city","aria-invalid":"true"}),e.jsx(a,{label:"Heimdal",value:"heimdal",name:"city","aria-invalid":"true"}),e.jsx(a,{label:"Midtbyen",value:"midtbyen",name:"city","aria-invalid":"true"}),e.jsx(H,{"data-color":"danger",children:"Du må velge en bydel før du kan fortsette."})]}),l=()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Hvilken bydel bor du i?"}),e.jsx(n.Description,{children:"Trondheim er delt inn i fire bydeler"}),e.jsx(a,{label:"Østbyen",value:"ostbyen",name:"city",readOnly:!0}),e.jsx(a,{label:"Lerkendal",value:"lerkendal",name:"city",readOnly:!0}),e.jsx(a,{label:"Heimdal",value:"heimdal",name:"city",readOnly:!0,checked:!0}),e.jsx(a,{label:"Midtbyen",value:"midtbyen",name:"city",readOnly:!0})]}),s=()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Kontaktes på e-post?"}),e.jsx(n.Description,{children:"Bekreft om du ønsker å bli kontaktet per e-post."}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-6)"},children:[e.jsx(a,{name:"my-inline",label:"Ja",value:"ja"}),e.jsx(a,{name:"my-inline",label:"Nei",value:"nei"})]})]}),t=()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Kontaktes på e-post?"}),e.jsx(n.Description,{children:"Bekreft om du ønsker å bli kontaktet per e-post."}),e.jsx(a,{variant:"outline",name:"my-inline",label:"Ja",value:"ja"}),e.jsx(a,{variant:"outline",name:"my-inline",label:"Nei",value:"nei"})]});i.__docgenInfo={description:"",methods:[],displayName:"Group"};r.__docgenInfo={description:"",methods:[],displayName:"WithError"};l.__docgenInfo={description:"",methods:[],displayName:"ReadOnly"};s.__docgenInfo={description:"",methods:[],displayName:"Inline"};t.__docgenInfo={description:"",methods:[],displayName:"Outline"};const M=["Preview","AriaLabel","Group","WithError","ReadOnly","Inline","Outline"];var c,m,u;d.parameters={...d.parameters,docs:{...(c=d.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: 'Radio',
    description: 'Description',
    disabled: false,
    readOnly: false,
    value: 'value',
    name: 'name'
  }
}`,...(u=(m=d.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var p,b,v;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    value: 'value',
    'aria-label': 'Radio'
  }
}`,...(v=(b=o.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var y,k,x;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`() => {
  return <Fieldset>
      <Fieldset.Legend>Hvilken iskremsmak er best?</Fieldset.Legend>
      <Fieldset.Description>Velg din favorittsmak blant alternativene.</Fieldset.Description>
      <Radio label="Vanilje" value="vanilje" name="icecream" />
      <Radio label="Jordbær" description="Jordbær er best" value="jordbær" name="icecream" />
      <Radio label="Sjokolade" value="sjokolade" name="icecream" />
      <Radio label="Jeg spiser ikke iskrem" value="spiser-ikke-is" name="icecream" />
    </Fieldset>;
}`,...(x=(k=i.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};var j,g,h;r.parameters={...r.parameters,docs:{...(j=r.parameters)==null?void 0:j.docs,source:{originalSource:`() => {
  return <Fieldset>
      <Fieldset.Legend>Hvilken bydel bor du i?</Fieldset.Legend>
      <Fieldset.Description>Trondheim er delt inn i fire bydeler</Fieldset.Description>
      <Radio label="Østbyen" value="ostbyen" name="city" aria-invalid="true" />
      <Radio label="Lerkendal" value="lerkendal" name="city" aria-invalid="true" />
      <Radio label="Heimdal" value="heimdal" name="city" aria-invalid="true" />
      <Radio label="Midtbyen" value="midtbyen" name="city" aria-invalid="true" />
      <ValidationMessage data-color="danger">Du må velge en bydel før du kan fortsette.</ValidationMessage>
    </Fieldset>;
}`,...(h=(g=r.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var F,f,R;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`() => {
  return <Fieldset>
      <Fieldset.Legend>Hvilken bydel bor du i?</Fieldset.Legend>
      <Fieldset.Description>Trondheim er delt inn i fire bydeler</Fieldset.Description>
      <Radio label="Østbyen" value="ostbyen" name="city" readOnly />
      <Radio label="Lerkendal" value="lerkendal" name="city" readOnly />
      <Radio label="Heimdal" value="heimdal" name="city" readOnly checked />
      <Radio label="Midtbyen" value="midtbyen" name="city" readOnly />
    </Fieldset>;
}`,...(R=(f=l.parameters)==null?void 0:f.docs)==null?void 0:R.source}}};var D,L,O;s.parameters={...s.parameters,docs:{...(D=s.parameters)==null?void 0:D.docs,source:{originalSource:`() => <Fieldset>
    <Fieldset.Legend>Kontaktes på e-post?</Fieldset.Legend>
    <Fieldset.Description>Bekreft om du ønsker å bli kontaktet per e-post.</Fieldset.Description>
    <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--ds-size-6)'
  }}>
      <Radio name="my-inline" label="Ja" value="ja" />
      <Radio name="my-inline" label="Nei" value="nei" />
    </div>
  </Fieldset>`,...(O=(L=s.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};var E,_,J;t.parameters={...t.parameters,docs:{...(E=t.parameters)==null?void 0:E.docs,source:{originalSource:`() => <Fieldset>
    <Fieldset.Legend>Kontaktes på e-post?</Fieldset.Legend>
    <Fieldset.Description>Bekreft om du ønsker å bli kontaktet per e-post.</Fieldset.Description>

    <Radio variant="outline" name="my-inline" label="Ja" value="ja" />
    <Radio variant="outline" name="my-inline" label="Nei" value="nei" />
  </Fieldset>`,...(J=(_=t.parameters)==null?void 0:_.docs)==null?void 0:J.source}}};export{o as AriaLabel,i as Group,s as Inline,t as Outline,d as Preview,l as ReadOnly,r as WithError,M as __namedExportsOrder,I as default};
