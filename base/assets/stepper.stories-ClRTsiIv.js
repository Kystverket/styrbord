var ar=Object.defineProperty;var t=(r,o)=>ar(r,"name",{value:o,configurable:!0});import{S as sr,b8 as or,j as e,d as a}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const pr={title:"Komponenter/Navigasjon/Stepper",component:or,decorators:[sr],tags:["autodocs","kyv"],argTypes:{}},n=[{label:"Lage vaffelrøre"},{label:"Steke vafler"},{label:"Vente på vafler"},{label:"Ha syltetøy på vafler"},{label:"Selge vafler"},{label:"Ta imot betaling"},{label:"Profitt"}],s={step:3,steps:[...n]},c={args:s},p={args:s,decorators:[r=>e.jsx(a,{width:"form-sidebar",p:4,children:e.jsx(r,{})})]},l={args:{...s,orientation:"vertical"},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},i={args:{...s,orientation:"horizontal",forceOrientation:!0},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},d={args:{...s,orientation:"horizontal",forceOrientation:!0},decorators:[r=>e.jsx(a,{p:4,children:e.jsx("div",{"data-size":"sm",children:e.jsx(r,{})})})]},u={args:{...s,labels:"never"},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},m={args:{...s,labels:"current"},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},S={args:{step:5,steps:n.map(r=>({...r,onClick:t(()=>{},"onClick")}))},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},f={args:{"data-size":"sm",step:5,steps:n.map(r=>({...r,onClick:t(()=>{},"onClick")}))},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},g={args:{"data-size":"lg",step:5,steps:n.map(r=>({...r,onClick:t(()=>{},"onClick")}))},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},h=["accent","success","warning","danger","neutral"],x={args:{step:5,steps:n.map((r,o)=>({...r,onClick:t(()=>{},"onClick"),variant:"filled","data-color":h[o%h.length]}))},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},y={args:{step:5,steps:n.map((r,o)=>({...r,onClick:t(()=>{},"onClick"),icon:o%3===0?"anchor":o%3===1?"archive":"chat"}))},decorators:[r=>e.jsx(a,{p:4,children:e.jsx(r,{})})]},lr=["Default","AutoVertical","Vertical","HorizontalForced","HorizontalForcedSmall","HideLabels","OnlyCurrentLabel","Clickable","Smaller","Larger","Colors","Icons"];var j,b,v;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: defaultProps
}`,...(v=(b=c.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var C,k,z;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: defaultProps,
  decorators: [Story => <Surface width="form-sidebar" p={4}>
        <Story />
      </Surface>]
}`,...(z=(k=p.parameters)==null?void 0:k.docs)==null?void 0:z.source}}};var P,H,L;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    orientation: 'vertical'
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(L=(H=l.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};var O,V,F;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    orientation: 'horizontal',
    forceOrientation: true
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(F=(V=i.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};var w,D,A;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    orientation: 'horizontal',
    forceOrientation: true
  },
  decorators: [Story => <Surface p={4}>
        <div data-size="sm">
          <Story />
        </div>
      </Surface>]
}`,...(A=(D=d.parameters)==null?void 0:D.docs)==null?void 0:A.source}}};var E,I,T;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    labels: 'never'
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(T=(I=u.parameters)==null?void 0:I.docs)==null?void 0:T.source}}};var _,K,N;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    labels: 'current'
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(N=(K=m.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};var R,q,B;S.parameters={...S.parameters,docs:{...(R=S.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    step: 5,
    steps: steps.map(step => ({
      ...step,
      onClick: () => {}
    }))
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(B=(q=S.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var G,J,M;f.parameters={...f.parameters,docs:{...(G=f.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    'data-size': 'sm',
    step: 5,
    steps: steps.map(step => ({
      ...step,
      onClick: () => {}
    }))
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(M=(J=f.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var Q,U,W;g.parameters={...g.parameters,docs:{...(Q=g.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    'data-size': 'lg',
    step: 5,
    steps: steps.map(step => ({
      ...step,
      onClick: () => {}
    }))
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(W=(U=g.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var X,Y,Z;x.parameters={...x.parameters,docs:{...(X=x.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    step: 5,
    steps: steps.map((step, index) => ({
      ...step,
      onClick: () => {},
      variant: 'filled',
      'data-color': colors[index % colors.length]
    }))
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(Z=(Y=x.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var $,rr,er;y.parameters={...y.parameters,docs:{...($=y.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    step: 5,
    steps: steps.map((step, index) => ({
      ...step,
      onClick: () => {},
      icon: index % 3 === 0 ? 'anchor' : index % 3 === 1 ? 'archive' : 'chat'
    }))
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(er=(rr=y.parameters)==null?void 0:rr.docs)==null?void 0:er.source}}};export{p as AutoVertical,S as Clickable,x as Colors,c as Default,u as HideLabels,i as HorizontalForced,d as HorizontalForcedSmall,y as Icons,g as Larger,m as OnlyCurrentLabel,f as Smaller,l as Vertical,lr as __namedExportsOrder,pr as default};
