var S=Object.defineProperty;var p=(t,e)=>S(t,"name",{value:e,configurable:!0});import{b1 as v,j as l,ah as B}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const{expect:a,userEvent:_,within:b}=__STORYBOOK_MODULE_TEST__,f=l.jsx(B,{children:"My trigger"}),j={title:"Komponenter/Dialoger og popovere/Tooltip",component:v,tags:["autodocs","ds"],parameters:{customStyles:{margin:"2rem",padding:"4rem"},chromatic:{disableSnapshot:!1},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tooltip/overview)"}}},play:p(async t=>{const e=b(t.canvasElement),i=e.getByRole("button");await _.hover(i),await new Promise(c=>{setTimeout(()=>{c(!0)},1e3)});const n=e.getByRole("tooltip");await a(n).toBeInTheDocument(),await a(n).toBeVisible()},"play")},o=p(t=>l.jsx(v,{...t,children:l.jsx(B,{children:"My trigger"})}),"Preview");o.args={content:"Tooltip text",placement:"top"};const r={args:{content:"Tooltip text",children:"My trigger"}};r.play=async t=>{const e=b(t.canvasElement),i=e.getByText("My trigger");await _.hover(i),await new Promise(c=>{setTimeout(()=>{c(!0)},1e3)});const n=e.getByRole("tooltip");await a(n).toBeInTheDocument(),await a(n).toBeVisible()};const s={args:{content:"Tooltip text",placement:"bottom",children:f}};o.__docgenInfo={description:"",methods:[],displayName:"Preview"};const D=["Preview","WithString","Placement"];var m,d,g;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`args => <Tooltip {...args}>
    <Button>My trigger</Button>
  </Tooltip>`,...(g=(d=o.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var u,h,y;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    content: 'Tooltip text',
    children: 'My trigger'
  }
}`,...(y=(h=r.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var T,w,x;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    content: 'Tooltip text',
    placement: 'bottom',
    children: defaultChildren
  }
}`,...(x=(w=s.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};export{s as Placement,o as Preview,r as WithString,D as __namedExportsOrder,j as default};
