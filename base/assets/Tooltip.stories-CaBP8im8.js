import{b1 as x,j as l,ah as v}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const{expect:a,userEvent:B,within:_}=__STORYBOOK_MODULE_TEST__,b=l.jsx(v,{children:"My trigger"}),E={title:"Components/Overlays/Tooltip",component:x,tags:["autodocs","ds"],parameters:{customStyles:{margin:"2rem",padding:"4rem"},chromatic:{disableSnapshot:!1},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tooltip/overview)"}}},play:async e=>{const o=_(e.canvasElement),i=o.getByRole("button");await B.hover(i),await new Promise(c=>{setTimeout(()=>{c(!0)},1e3)});const n=o.getByRole("tooltip");await a(n).toBeInTheDocument(),await a(n).toBeVisible()}},t=e=>l.jsx(x,{...e,children:l.jsx(v,{children:"My trigger"})});t.args={content:"Tooltip text",placement:"top"};const s={args:{content:"Tooltip text",children:"My trigger"}};s.play=async e=>{const o=_(e.canvasElement),i=o.getByText("My trigger");await B.hover(i),await new Promise(c=>{setTimeout(()=>{c(!0)},1e3)});const n=o.getByRole("tooltip");await a(n).toBeInTheDocument(),await a(n).toBeVisible()};const r={args:{content:"Tooltip text",placement:"bottom",children:b}};t.__docgenInfo={description:"",methods:[],displayName:"Preview"};const M=["Preview","WithString","Placement"];var p,m,d;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`args => <Tooltip {...args}>
    <Button>My trigger</Button>
  </Tooltip>`,...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var g,u,h;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    content: 'Tooltip text',
    children: 'My trigger'
  }
}`,...(h=(u=s.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var y,T,w;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    content: 'Tooltip text',
    placement: 'bottom',
    children: defaultChildren
  }
}`,...(w=(T=r.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};export{r as Placement,t as Preview,s as WithString,M as __namedExportsOrder,E as default};
