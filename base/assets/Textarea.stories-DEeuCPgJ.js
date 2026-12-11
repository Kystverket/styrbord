var b=Object.defineProperty;var t=(a,s)=>b(a,"name",{value:s,configurable:!0});import{aI as l,r as z,j as e,aG as d,ax as F,P as L,ah as f}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const C={title:"Komponenter/Skjema/Textarea 2",component:l,tags:["autodocs","ds"],decorators:[(a,{parameters:s})=>e.jsxs("div",{id:"story-render",style:{display:"flex",flexDirection:"column",gap:"var(--ds-size-2)",maxWidth:"100%",width:s.layout==="padded"?"":"20rem"},children:[e.jsx("style",{children:"#storybook-root{max-width:100vw}"}),e.jsx(a,{})]})],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/textarea/overview)"}}}},n={args:{disabled:!1,readOnly:!1,cols:40,id:"my-textarea"},render:t(a=>e.jsxs(e.Fragment,{children:[e.jsx(d,{htmlFor:a.id,children:"Label"}),e.jsx(l,{...a})]}),"render")},o={args:{cols:40,id:"my-textarea"},parameters:{layout:"padded"},render:t(a=>e.jsxs(e.Fragment,{children:[e.jsx(d,{htmlFor:a.id,children:"Label"}),e.jsx(l,{...a})]}),"render")},r=t(a=>{const[s,i]=z.useState(`${a.value||""}`);return e.jsxs(e.Fragment,{children:[e.jsx(d,{htmlFor:a.id,children:"Kontroller meg!"}),e.jsx(l,{cols:40,onChange:t(j=>i(j.target.value),"onChange"),value:s,...a}),e.jsx(F,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(L,{style:{margin:"var(--ds-size-2) 0"},children:["Du har skrevet inn: ",s]}),e.jsx(f,{onClick:t(()=>i("Pizza"),"onClick"),children:"Jeg vil ha Pizza"})]})},"Controlled");r.args={id:"my-textarea"};r.parameters={docs:{source:{type:"code"}}};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};const D=["Preview","FullWidth","Controlled"];var c,m,u;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    disabled: false,
    readOnly: false,
    cols: 40,
    id: 'my-textarea'
  },
  render: args => <>
      <Label htmlFor={args.id}>Label</Label>
      <Textarea {...args} />
    </>
}`,...(u=(m=n.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var p,g,x;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    cols: 40,
    id: 'my-textarea'
  },
  parameters: {
    layout: 'padded'
  },
  render: args => <>
      <Label htmlFor={args.id}>Label</Label>
      <Textarea {...args} />
    </>
}`,...(x=(g=o.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var h,v,y;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(\`\${args.value || ''}\`);
  return <>
      <Label htmlFor={args.id}>Kontroller meg!</Label>
      <Textarea cols={40} onChange={e => setValue(e.target.value)} value={value} {...args} />

      <Divider style={{
      marginTop: 'var(--ds-size-4)'
    }} />

      <Paragraph style={{
      margin: 'var(--ds-size-2) 0'
    }}>Du har skrevet inn: {value}</Paragraph>
      <Button onClick={() => setValue('Pizza')}>Jeg vil ha Pizza</Button>
    </>;
}`,...(y=(v=r.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};export{r as Controlled,o as FullWidth,n as Preview,D as __namedExportsOrder,C as default};
