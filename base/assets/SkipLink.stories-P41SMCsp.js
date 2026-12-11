var u=Object.defineProperty;var o=(n,s)=>u(n,"name",{value:s,configurable:!0});import{b7 as k,j as e,P as g}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const{expect:r,userEvent:f,within:x}=__STORYBOOK_MODULE_TEST__,j={title:"Komponenter/Navigasjon/SkipLink",component:k,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/skip-link/overview)"}}}},a=o(n=>e.jsxs(e.Fragment,{children:[e.jsxs(g,{children:["For å vise skiplinken, tab til dette eksempelet, eller klikk inni eksempelet og trykk ",e.jsx("kbd",{children:"Tab"}),".",e.jsx(k,{...n,href:"#main-content",children:"Hopp til hovedinnhold"})]}),e.jsx("main",{id:"main-content",tabIndex:-1,children:"Region som kan motta fokus fra skiplink."})]}),"Preview"),i=o(()=>e.jsxs(g,{children:["For å vise skiplinken, tab til dette eksempelet, eller klikk inni eksempelet og trykk ",e.jsx("kbd",{children:"Tab"}),".",e.jsx(k,{href:"#main-content",children:"Hopp til hovedinnhold"}),e.jsx("main",{id:"main-content",tabIndex:-1,children:"Region som kan motta fokus fra skiplink."})]}),"Tabbed");i.play=async n=>{const t=x(n.canvasElement).getByRole("link");await r(t).not.toSatisfy(l),await f.tab(),await r(t).toSatisfy(l),await r(t).toHaveFocus()};function l(n){const{height:s,width:t}=n.getBoundingClientRect();return s>1&&t>1}o(l,"isVisibleOnScreen");a.__docgenInfo={description:"",methods:[],displayName:"Preview"};i.__docgenInfo={description:"",methods:[{name:"play",docblock:null,modifiers:["static"],params:[{name:"ctx",optional:!1,type:null}],returns:null}],displayName:"Tabbed"};const _=["Preview","Tabbed"];var p,d,c;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`args => <>
    <Paragraph>
      For å vise skiplinken, tab til dette eksempelet, eller klikk inni eksempelet og trykk <kbd>Tab</kbd>.
      <SkipLink {...args} href="#main-content">
        Hopp til hovedinnhold
      </SkipLink>
    </Paragraph>
    <main id="main-content" tabIndex={-1}>
      Region som kan motta fokus fra skiplink.
    </main>
  </>`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var m,h,b;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`() => <Paragraph>
    For å vise skiplinken, tab til dette eksempelet, eller klikk inni eksempelet og trykk <kbd>Tab</kbd>.
    <SkipLink href="#main-content">Hopp til hovedinnhold</SkipLink>
    <main id="main-content" tabIndex={-1}>
      Region som kan motta fokus fra skiplink.
    </main>
  </Paragraph>`,...(b=(h=i.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};export{a as Preview,i as Tabbed,_ as __namedExportsOrder,j as default};
