var j=Object.defineProperty;var c=(i,o)=>j(i,"name",{value:o,configurable:!0});import{al as s,j as e,av as d}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const F={title:"Komponenter/Skjema/Switch",component:s,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/switch/overview)"}}}},n={args:{label:"Switch",description:"",disabled:!1,readOnly:!1,position:"start"}},t={...n,args:{...n.args,checked:!0}},r={render:c(({"aria-label":i,"aria-labelledby":o,...a})=>e.jsxs(d,{children:[e.jsx(d.Legend,{children:"Skru av/på en eller flere innstillinger"}),e.jsx(s,{label:"Innstilling 1",description:"Beskrivelse av innstilling",value:"alt1",checked:!0,...a}),e.jsx(s,{label:"Innstilling 2",value:"alt2",...a}),e.jsx(s,{label:"Innstilling 3",value:"alt3",...a}),e.jsx(s,{label:"Innstilling 4",value:"alt4",description:"Du mangler rettigheter for denne instillingen",readOnly:!0,...a})]}),"render")},l={...r,args:{position:"end"}},G=["Preview","Checked","Group","GroupEnd"];var p,u,g;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: 'Switch',
    description: '',
    disabled: false,
    readOnly: false,
    position: 'start'
  }
}`,...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var m,v,b;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...Preview,
  args: {
    ...Preview.args,
    checked: true
  }
}`,...(b=(v=t.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var h,S,w;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(w=(S=r.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var k,x,f;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  ...Group,
  args: {
    position: 'end'
  }
}`,...(f=(x=l.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};export{t as Checked,r as Group,l as GroupEnd,n as Preview,G as __namedExportsOrder,F as default};
