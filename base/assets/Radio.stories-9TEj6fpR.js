var I=Object.defineProperty;var i=(S,N)=>I(S,"name",{value:N,configurable:!0});import{aJ as a,j as e,av as n,aw as M}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const W={title:"Komponenter/Skjema/Radio",component:a,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/radio/overview)"}}}},o={args:{label:"Radio",description:"Description",disabled:!1,readOnly:!1,value:"value",name:"name"}},c={args:{value:"value","aria-label":"Radio"}},r=i(()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Hvilken iskremsmak er best?"}),e.jsx(n.Description,{children:"Velg din favorittsmak blant alternativene."}),e.jsx(a,{label:"Vanilje",value:"vanilje",name:"icecream"}),e.jsx(a,{label:"Jordbær",description:"Jordbær er best",value:"jordbær",name:"icecream"}),e.jsx(a,{label:"Sjokolade",value:"sjokolade",name:"icecream"}),e.jsx(a,{label:"Jeg spiser ikke iskrem",value:"spiser-ikke-is",name:"icecream"})]}),"Group"),l=i(()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Hvilken bydel bor du i?"}),e.jsx(n.Description,{children:"Trondheim er delt inn i fire bydeler"}),e.jsx(a,{label:"Østbyen",value:"ostbyen",name:"city","aria-invalid":"true"}),e.jsx(a,{label:"Lerkendal",value:"lerkendal",name:"city","aria-invalid":"true"}),e.jsx(a,{label:"Heimdal",value:"heimdal",name:"city","aria-invalid":"true"}),e.jsx(a,{label:"Midtbyen",value:"midtbyen",name:"city","aria-invalid":"true"}),e.jsx(M,{"data-color":"danger",children:"Du må velge en bydel før du kan fortsette."})]}),"WithError"),s=i(()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Hvilken bydel bor du i?"}),e.jsx(n.Description,{children:"Trondheim er delt inn i fire bydeler"}),e.jsx(a,{label:"Østbyen",value:"ostbyen",name:"city",readOnly:!0}),e.jsx(a,{label:"Lerkendal",value:"lerkendal",name:"city",readOnly:!0}),e.jsx(a,{label:"Heimdal",value:"heimdal",name:"city",readOnly:!0,checked:!0}),e.jsx(a,{label:"Midtbyen",value:"midtbyen",name:"city",readOnly:!0})]}),"ReadOnly"),t=i(()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Kontaktes på e-post?"}),e.jsx(n.Description,{children:"Bekreft om du ønsker å bli kontaktet per e-post."}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-6)"},children:[e.jsx(a,{name:"my-inline",label:"Ja",value:"ja"}),e.jsx(a,{name:"my-inline",label:"Nei",value:"nei"})]})]}),"Inline"),d=i(()=>e.jsxs(n,{children:[e.jsx(n.Legend,{children:"Kontaktes på e-post?"}),e.jsx(n.Description,{children:"Bekreft om du ønsker å bli kontaktet per e-post."}),e.jsx(a,{variant:"outline",name:"my-inline",label:"Ja",value:"ja"}),e.jsx(a,{variant:"outline",name:"my-inline",label:"Nei",value:"nei"})]}),"Outline");r.__docgenInfo={description:"",methods:[],displayName:"Group"};l.__docgenInfo={description:"",methods:[],displayName:"WithError"};s.__docgenInfo={description:"",methods:[],displayName:"ReadOnly"};t.__docgenInfo={description:"",methods:[],displayName:"Inline"};d.__docgenInfo={description:"",methods:[],displayName:"Outline"};const B=["Preview","AriaLabel","Group","WithError","ReadOnly","Inline","Outline"];var m,u,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: 'Radio',
    description: 'Description',
    disabled: false,
    readOnly: false,
    value: 'value',
    name: 'name'
  }
}`,...(p=(u=o.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};var b,v,y;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    value: 'value',
    'aria-label': 'Radio'
  }
}`,...(y=(v=c.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var k,x,j;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`() => {
  return <Fieldset>
      <Fieldset.Legend>Hvilken iskremsmak er best?</Fieldset.Legend>
      <Fieldset.Description>Velg din favorittsmak blant alternativene.</Fieldset.Description>
      <Radio label="Vanilje" value="vanilje" name="icecream" />
      <Radio label="Jordbær" description="Jordbær er best" value="jordbær" name="icecream" />
      <Radio label="Sjokolade" value="sjokolade" name="icecream" />
      <Radio label="Jeg spiser ikke iskrem" value="spiser-ikke-is" name="icecream" />
    </Fieldset>;
}`,...(j=(x=r.parameters)==null?void 0:x.docs)==null?void 0:j.source}}};var g,h,F;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`() => {
  return <Fieldset>
      <Fieldset.Legend>Hvilken bydel bor du i?</Fieldset.Legend>
      <Fieldset.Description>Trondheim er delt inn i fire bydeler</Fieldset.Description>
      <Radio label="Østbyen" value="ostbyen" name="city" aria-invalid="true" />
      <Radio label="Lerkendal" value="lerkendal" name="city" aria-invalid="true" />
      <Radio label="Heimdal" value="heimdal" name="city" aria-invalid="true" />
      <Radio label="Midtbyen" value="midtbyen" name="city" aria-invalid="true" />
      <ValidationMessage data-color="danger">Du må velge en bydel før du kan fortsette.</ValidationMessage>
    </Fieldset>;
}`,...(F=(h=l.parameters)==null?void 0:h.docs)==null?void 0:F.source}}};var f,R,D;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`() => {
  return <Fieldset>
      <Fieldset.Legend>Hvilken bydel bor du i?</Fieldset.Legend>
      <Fieldset.Description>Trondheim er delt inn i fire bydeler</Fieldset.Description>
      <Radio label="Østbyen" value="ostbyen" name="city" readOnly />
      <Radio label="Lerkendal" value="lerkendal" name="city" readOnly />
      <Radio label="Heimdal" value="heimdal" name="city" readOnly checked />
      <Radio label="Midtbyen" value="midtbyen" name="city" readOnly />
    </Fieldset>;
}`,...(D=(R=s.parameters)==null?void 0:R.docs)==null?void 0:D.source}}};var L,O,E;t.parameters={...t.parameters,docs:{...(L=t.parameters)==null?void 0:L.docs,source:{originalSource:`() => <Fieldset>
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
  </Fieldset>`,...(E=(O=t.parameters)==null?void 0:O.docs)==null?void 0:E.source}}};var _,J,H;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`() => <Fieldset>
    <Fieldset.Legend>Kontaktes på e-post?</Fieldset.Legend>
    <Fieldset.Description>Bekreft om du ønsker å bli kontaktet per e-post.</Fieldset.Description>

    <Radio variant="outline" name="my-inline" label="Ja" value="ja" />
    <Radio variant="outline" name="my-inline" label="Nei" value="nei" />
  </Fieldset>`,...(H=(J=d.parameters)==null?void 0:J.docs)==null?void 0:H.source}}};export{c as AriaLabel,r as Group,t as Inline,d as Outline,o as Preview,s as ReadOnly,l as WithError,B as __namedExportsOrder,W as default};
