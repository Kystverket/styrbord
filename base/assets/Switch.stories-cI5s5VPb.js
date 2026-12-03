import{al as s,j as e,av as i}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const y={title:"Components/Form/Switch",component:s,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/switch/overview)"}}}},n={args:{label:"Switch",description:"",disabled:!1,readOnly:!1,position:"start"}},t={...n,args:{...n.args,checked:!0}},r={render:({"aria-label":x,"aria-labelledby":f,...a})=>e.jsxs(i,{children:[e.jsx(i.Legend,{children:"Skru av/på en eller flere innstillinger"}),e.jsx(s,{label:"Innstilling 1",description:"Beskrivelse av innstilling",value:"alt1",checked:!0,...a}),e.jsx(s,{label:"Innstilling 2",value:"alt2",...a}),e.jsx(s,{label:"Innstilling 3",value:"alt3",...a}),e.jsx(s,{label:"Innstilling 4",value:"alt4",description:"Du mangler rettigheter for denne instillingen",readOnly:!0,...a})]})},l={...r,args:{position:"end"}},I=["Preview","Checked","Group","GroupEnd"];var o,c,d;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    label: 'Switch',
    description: '',
    disabled: false,
    readOnly: false,
    position: 'start'
  }
}`,...(d=(c=n.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var p,u,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...Preview,
  args: {
    ...Preview.args,
    checked: true
  }
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var m,v,b;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({
    'aria-label': a,
    'aria-labelledby': b,
    ...args
  }) => <Fieldset>
      <Fieldset.Legend>Skru av/på en eller flere innstillinger</Fieldset.Legend>
      <Switch label="Innstilling 1" description="Beskrivelse av innstilling" value="alt1" checked {...args} />
      <Switch label="Innstilling 2" value="alt2" {...args} />
      <Switch label="Innstilling 3" value="alt3" {...args} />
      <Switch label="Innstilling 4" value="alt4" description="Du mangler rettigheter for denne instillingen" readOnly {...args} />
    </Fieldset>
}`,...(b=(v=r.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var h,w,S;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  ...Group,
  args: {
    position: 'end'
  }
}`,...(S=(w=l.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};export{t as Checked,r as Group,l as GroupEnd,n as Preview,I as __namedExportsOrder,y as default};
