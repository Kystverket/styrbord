import{aI as o,r as j,j as e,aG as l,ax as b,P as z,ah as F}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const P={title:"Components/Form/Textarea 2",component:o,tags:["autodocs","ds"],decorators:[(a,{parameters:s})=>e.jsxs("div",{id:"story-render",style:{display:"flex",flexDirection:"column",gap:"var(--ds-size-2)",maxWidth:"100%",width:s.layout==="padded"?"":"20rem"},children:[e.jsx("style",{children:"#storybook-root{max-width:100vw}"}),e.jsx(a,{})]})],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/textarea/overview)"}}}},t={args:{disabled:!1,readOnly:!1,cols:40,id:"my-textarea"},render:a=>e.jsxs(e.Fragment,{children:[e.jsx(l,{htmlFor:a.id,children:"Label"}),e.jsx(o,{...a})]})},n={args:{cols:40,id:"my-textarea"},parameters:{layout:"padded"},render:a=>e.jsxs(e.Fragment,{children:[e.jsx(l,{htmlFor:a.id,children:"Label"}),e.jsx(o,{...a})]})},r=a=>{const[s,d]=j.useState(`${a.value||""}`);return e.jsxs(e.Fragment,{children:[e.jsx(l,{htmlFor:a.id,children:"Kontroller meg!"}),e.jsx(o,{cols:40,onChange:y=>d(y.target.value),value:s,...a}),e.jsx(b,{style:{marginTop:"var(--ds-size-4)"}}),e.jsxs(z,{style:{margin:"var(--ds-size-2) 0"},children:["Du har skrevet inn: ",s]}),e.jsx(F,{onClick:()=>d("Pizza"),children:"Jeg vil ha Pizza"})]})};r.args={id:"my-textarea"};r.parameters={docs:{source:{type:"code"}}};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};const C=["Preview","FullWidth","Controlled"];var i,c,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(m=(c=t.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var u,p,g;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(g=(p=n.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var x,h,v;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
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
}`,...(v=(h=r.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};export{r as Controlled,n as FullWidth,t as Preview,C as __namedExportsOrder,P as default};
