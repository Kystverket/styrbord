var R=Object.defineProperty;var e=(t,a)=>R(t,"name",{value:a,configurable:!0});import{S as U,aV as v,r as n,j as r}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const j={title:"Komponenter/Skjema/RichTextArea/Toolbar",component:v,decorators:[U],tags:["autodocs","kyv","beta"],argTypes:{onBold:{action:"onBold"},onItalic:{action:"onItalic"},onBulletList:{action:"onBulletList"},onOrderedList:{action:"onOrderedList"},onUndo:{action:"onUndo"},onRedo:{action:"onRedo"},onFormatChange:{action:"onFormatChange"},onLink:{action:"onLink"},onImageUpload:{action:"onImageUpload"}}},A=e(t=>{const[a,p]=n.useState(t.isBoldActive),[B,I]=n.useState(t.isItalicActive),[f,k]=n.useState(t.isBulletListActive),[O,S]=n.useState(t.isOrderedListActive),[F,b]=n.useState(t.isLinkActive),[h,x]=n.useState(t.selectedFormat);return r.jsx("div",{style:{padding:"1rem"},children:r.jsx(v,{...t,isBoldActive:a,isItalicActive:B,isBulletListActive:f,isOrderedListActive:O,isLinkActive:F,selectedFormat:h,onBold:e(()=>{p(o=>!o),t.onBold()},"onBold"),onItalic:e(()=>{I(o=>!o),t.onItalic()},"onItalic"),onBulletList:e(()=>{k(o=>!o),t.onBulletList()},"onBulletList"),onOrderedList:e(()=>{S(o=>!o),t.onOrderedList()},"onOrderedList"),onLink:e(()=>{b(o=>!o),t.onLink()},"onLink"),onFormatChange:e(o=>{x(o),t.onFormatChange(o)},"onFormatChange"),onUndo:e(()=>t.onUndo(),"onUndo"),onRedo:e(()=>t.onRedo(),"onRedo")})})},"renderInteractive"),i={args:{disabled:!1,isBoldActive:!1,isItalicActive:!1,isBulletListActive:!1,isOrderedListActive:!1,isLinkActive:!1,selectedFormat:"paragraph",onBold:e(()=>{},"onBold"),onItalic:e(()=>{},"onItalic"),onBulletList:e(()=>{},"onBulletList"),onOrderedList:e(()=>{},"onOrderedList"),onUndo:e(()=>{},"onUndo"),onRedo:e(()=>{},"onRedo"),onFormatChange:e(()=>{},"onFormatChange"),onLink:e(()=>{},"onLink")},render:A},s={args:{...i.args,disabled:!0},render:A},y=["Default","Disabled"];var d,c,l;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    disabled: false,
    isBoldActive: false,
    isItalicActive: false,
    isBulletListActive: false,
    isOrderedListActive: false,
    isLinkActive: false,
    selectedFormat: 'paragraph',
    onBold: () => {},
    onItalic: () => {},
    onBulletList: () => {},
    onOrderedList: () => {},
    onUndo: () => {},
    onRedo: () => {},
    onFormatChange: () => {},
    onLink: () => {}
  },
  render: renderInteractive
}`,...(l=(c=i.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var L,u,m;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: renderInteractive
}`,...(m=(u=s.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};export{i as Default,s as Disabled,y as __namedExportsOrder,j as default};
