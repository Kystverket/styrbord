var y=Object.defineProperty;var i=(l,b)=>y(l,"name",{value:b,configurable:!0});import{aF as s,j as e,aG as a,aH as d,aI as L,ax as w,aw as A}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const N={title:"Komponenter/Skjema/Field",component:s,tags:["autodocs","ds"],parameters:{customStyles:{maxWidth:600,width:"90vw"},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/field/overview)"}}}},r=i(()=>e.jsxs(s,{children:[e.jsx(a,{children:"Etternavn"}),e.jsx(s.Description,{children:"Etternavn kan ikke inneholde mellomrom"}),e.jsx(d,{defaultValue:"Nordmann Svenske"}),e.jsx(A,{children:"Du kan ikke ha mellomrom i etternavnet ditt"})]}),"Preview"),o=i(()=>e.jsxs(s,{children:[e.jsx(a,{children:"Hvor mange kroner koster det per måned?"}),e.jsxs(s.Affixes,{children:[e.jsx(s.Affix,{children:"NOK"}),e.jsx(d,{}),e.jsx(s.Affix,{children:"pr. mnd."})]})]}),"Affix"),t=i(()=>e.jsxs(s,{children:[e.jsx(a,{children:"Legg til en beskrivelse"}),e.jsx(L,{rows:2}),e.jsx(s.Counter,{limit:10})]}),"Counter"),n=i(()=>e.jsxs(e.Fragment,{children:[e.jsxs(s,{position:"end",children:[e.jsx(a,{children:"Flymodus"}),e.jsx(d,{type:"checkbox",role:"switch"})]}),e.jsx(w,{}),e.jsxs(s,{position:"end",children:[e.jsx(a,{children:"Lydløs"}),e.jsx(d,{type:"checkbox",role:"switch"})]})]}),"Position");n.decorators=[l=>e.jsx("div",{style:{maxWidth:200,margin:"auto"},children:e.jsx(l,{})})];r.__docgenInfo={description:"",methods:[],displayName:"Preview"};o.__docgenInfo={description:"",methods:[],displayName:"Affix"};t.__docgenInfo={description:"",methods:[],displayName:"Counter"};n.__docgenInfo={description:"",methods:[],displayName:"Position"};const S=["Preview","Affix","Counter","Position"];var c,m,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`() => {
  return <Field>
      <Label>Etternavn</Label>
      <Field.Description>Etternavn kan ikke inneholde mellomrom</Field.Description>
      <Input defaultValue="Nordmann Svenske" />
      <ValidationMessage>Du kan ikke ha mellomrom i etternavnet ditt</ValidationMessage>
    </Field>;
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var x,u,h;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`() => <Field>
    <Label>Hvor mange kroner koster det per måned?</Label>
    <Field.Affixes>
      <Field.Affix>NOK</Field.Affix>
      <Input />
      <Field.Affix>pr. mnd.</Field.Affix>
    </Field.Affixes>
  </Field>`,...(h=(u=o.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var f,j,F;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`() => <Field>
    <Label>Legg til en beskrivelse</Label>
    <Textarea rows={2} />
    <Field.Counter limit={10} />
  </Field>`,...(F=(j=t.parameters)==null?void 0:j.docs)==null?void 0:F.source}}};var k,g,v;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`() => <>
    <Field position="end">
      <Label>Flymodus</Label>
      <Input type="checkbox" role="switch" />
    </Field>
    <Divider />
    <Field position="end">
      <Label>Lydløs</Label>
      <Input type="checkbox" role="switch" />
    </Field>
  </>`,...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};export{o as Affix,t as Counter,n as Position,r as Preview,S as __namedExportsOrder,N as default};
