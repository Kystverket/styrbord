var E=Object.defineProperty;var e=(o,p)=>E(o,"name",{value:p,configurable:!0});import{S as W,aR as x,r as v,j as t,aS as H}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const L={title:"Komponenter/Skjema/RichTextArea/LinkEditor",component:x,decorators:[W],tags:["autodocs","kyv","beta"],argTypes:{onSave:{action:"onSave"},onClose:{action:"onClose"},onRemove:{action:"onRemove"},hasSelection:{control:"boolean"}}},d=e(o=>{const[p,r]=v.useState(!0),[j,l]=v.useState(o.href??"https://www.kystverket.no");return t.jsxs("div",{style:{padding:"2rem",display:"grid",gap:"0.75rem",maxWidth:"28rem"},children:[t.jsx("div",{children:t.jsx(H,{variant:"secondary",popovertarget:o.anchorId,onClick:e(()=>{r(n=>!n)},"onClick"),children:"Toggle link editor"})}),t.jsx(x,{...o,href:j,open:p,hasSelection:o.hasSelection,onClose:e(()=>{r(!1),o.onClose()},"onClose"),onSave:e(n=>{l(n),o.onSave(n),r(!1)},"onSave"),onRemove:e(()=>{l(""),o.onRemove(),r(!1)},"onRemove")})]})},"renderInteractive"),s={args:{open:!0,anchorId:"link-editor-story-popover",href:"https://www.kystverket.no",hasSelection:!0,onSave:e(()=>{},"onSave"),onClose:e(()=>{},"onClose"),onRemove:e(()=>{},"onRemove")},render:d},a={args:{open:!0,anchorId:"link-editor-story-popover",href:"",hasSelection:!0,onSave:e(()=>{},"onSave"),onClose:e(()=>{},"onClose"),onRemove:e(()=>{},"onRemove")},render:d},c={args:{open:!0,anchorId:"link-editor-story-popover",href:"https://www.kystverket.no",hasSelection:!0,onSave:e(()=>{},"onSave"),onClose:e(()=>{},"onClose"),onRemove:e(()=>{},"onRemove")},render:d},i={args:{open:!0,anchorId:"link-editor-story-popover",href:"",hasSelection:!1,onSave:e(()=>{},"onSave"),onClose:e(()=>{},"onClose"),onRemove:e(()=>{},"onRemove")},render:d},N=["Default","WithoutHref","WithHref","NoSelection"];var h,m,u;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    open: true,
    anchorId: 'link-editor-story-popover',
    href: 'https://www.kystverket.no',
    hasSelection: true,
    onSave: () => {},
    onClose: () => {},
    onRemove: () => {}
  },
  render: renderInteractive
}`,...(u=(m=s.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var S,k,f;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    open: true,
    anchorId: 'link-editor-story-popover',
    href: '',
    hasSelection: true,
    onSave: () => {},
    onClose: () => {},
    onRemove: () => {}
  },
  render: renderInteractive
}`,...(f=(k=a.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};var y,w,R;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    open: true,
    anchorId: 'link-editor-story-popover',
    href: 'https://www.kystverket.no',
    hasSelection: true,
    onSave: () => {},
    onClose: () => {},
    onRemove: () => {}
  },
  render: renderInteractive
}`,...(R=(w=c.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var g,I,C;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    open: true,
    anchorId: 'link-editor-story-popover',
    href: '',
    hasSelection: false,
    onSave: () => {},
    onClose: () => {},
    onRemove: () => {}
  },
  render: renderInteractive
}`,...(C=(I=i.parameters)==null?void 0:I.docs)==null?void 0:C.source}}};export{s as Default,i as NoSelection,c as WithHref,a as WithoutHref,N as __namedExportsOrder,L as default};
