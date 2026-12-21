var ce=Object.defineProperty;var t=(e,a)=>ce(e,"name",{value:a,configurable:!0});import{S as pe,ba as ne,j as r,d as s}from"./iframe-DnMB3yc0.js";import"./preload-helper-WZGGo0DI.js";const ue={title:"Komponenter/Navigasjon/Stepper",component:ne,decorators:[pe],tags:["autodocs","kyv"],argTypes:{}},n=[{label:"Lage vaffelrøre"},{label:"Steke vafler"},{label:"Vente på vafler"},{label:"Ha syltetøy på vafler"},{label:"Selge vafler"},{label:"Ta imot betaling"},{label:"Profitt"}],o={step:3,steps:[...n]},c={args:o},p={args:o,decorators:[e=>r.jsx(s,{width:"form-sidebar",p:4,children:r.jsx(e,{})})]},l={args:{...o,orientation:"vertical"},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},i={args:{...o,orientation:"horizontal",forceOrientation:!0},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},d={args:{...o,orientation:"horizontal",forceOrientation:!0},decorators:[e=>r.jsx(s,{p:4,children:r.jsx("div",{"data-size":"sm",children:r.jsx(e,{})})})]},m={args:{...o,labels:"never"},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},u={args:{...o,labels:"current"},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},S={args:{step:5,steps:n.map(e=>({...e,onClick:t(()=>{},"onClick")}))},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},g={args:{"data-size":"sm",step:5,steps:n.map(e=>({...e,onClick:t(()=>{},"onClick")}))},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},f={args:{"data-size":"lg",step:5,steps:n.map(e=>({...e,onClick:t(()=>{},"onClick")}))},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},h=["accent","success","warning","danger","neutral"],x={args:{step:5,steps:n.map((e,a)=>({...e,onClick:t(()=>{},"onClick"),variant:"filled","data-color":h[a%h.length]}))},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},y={args:{step:5,steps:n.map((e,a)=>({...e,onClick:t(()=>{},"onClick"),icon:a%3===0?"anchor":a%3===1?"archive":"chat"}))},decorators:[e=>r.jsx(s,{p:4,children:r.jsx(e,{})})]},le=[{label:"Opprett sak"},{label:"Fyll ut opplysninger"},{label:"Last opp vedlegg"},{label:"Ferdigstill brev"},{label:"Send til godkjenning"}],b={name:"Lange navn i smal ramme",args:{step:3,steps:le,orientation:"horizontal",forceOrientation:!0},parameters:{docs:{description:{story:"Navnene brytes over flere linjer i stedet for å kuttes, og strekene står midt på sirklene. Smalere enn 40rem vises bare navnet på det aktive steget. De andre leses fortsatt av skjermleser."}}},render:t(e=>r.jsx(s,{gap:6,p:4,children:["24rem","44rem","60rem"].map(a=>r.jsxs(s,{gap:2,style:{width:a,maxWidth:"100%"},children:[r.jsx("span",{children:a}),r.jsx(s,{"border-style":"solid",radius:"default",p:3,children:r.jsx(ne,{...e})})]},a))}),"render")},Se=["Default","AutoVertical","Vertical","HorizontalForced","HorizontalForcedSmall","HideLabels","OnlyCurrentLabel","Clickable","Smaller","Larger","Colors","Icons","LongLabelsNarrow"];var j,v,k;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: defaultProps
}`,...(k=(v=c.parameters)==null?void 0:v.docs)==null?void 0:k.source}}};var z,C,L;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: defaultProps,
  decorators: [Story => <Surface width="form-sidebar" p={4}>
        <Story />
      </Surface>]
}`,...(L=(C=p.parameters)==null?void 0:C.docs)==null?void 0:L.source}}};var O,P,w;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    orientation: 'vertical'
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(w=(P=l.parameters)==null?void 0:P.docs)==null?void 0:w.source}}};var H,E,F;i.parameters={...i.parameters,docs:{...(H=i.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    orientation: 'horizontal',
    forceOrientation: true
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(F=(E=i.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};var D,N,V;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(V=(N=d.parameters)==null?void 0:N.docs)==null?void 0:V.source}}};var A,I,T;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    labels: 'never'
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(T=(I=m.parameters)==null?void 0:I.docs)==null?void 0:T.source}}};var W,_,K;u.parameters={...u.parameters,docs:{...(W=u.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    labels: 'current'
  },
  decorators: [Story => <Surface p={4}>
        <Story />
      </Surface>]
}`,...(K=(_=u.parameters)==null?void 0:_.docs)==null?void 0:K.source}}};var R,q,B;S.parameters={...S.parameters,docs:{...(R=S.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(B=(q=S.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var G,J,M;g.parameters={...g.parameters,docs:{...(G=g.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(M=(J=g.parameters)==null?void 0:J.docs)==null?void 0:M.source}}};var Q,U,X;f.parameters={...f.parameters,docs:{...(Q=f.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(X=(U=f.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};var Y,Z,$;x.parameters={...x.parameters,docs:{...(Y=x.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...($=(Z=x.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var ee,re,se;y.parameters={...y.parameters,docs:{...(ee=y.parameters)==null?void 0:ee.docs,source:{originalSource:`{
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
}`,...(se=(re=y.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var ae,te,oe;b.parameters={...b.parameters,docs:{...(ae=b.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Lange navn i smal ramme',
  args: {
    step: 3,
    steps: longSteps,
    orientation: 'horizontal',
    forceOrientation: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Navnene brytes over flere linjer i stedet for å kuttes, og strekene står midt på sirklene. ' + 'Smalere enn 40rem vises bare navnet på det aktive steget. De andre leses fortsatt av skjermleser.'
      }
    }
  },
  render: args => <Surface gap={6} p={4}>
      {['24rem', '44rem', '60rem'].map(width => <Surface key={width} gap={2} style={{
      width,
      maxWidth: '100%'
    }}>
          <span>{width}</span>
          <Surface border-style="solid" radius="default" p={3}>
            <Stepper {...args} />
          </Surface>
        </Surface>)}
    </Surface>
}`,...(oe=(te=b.parameters)==null?void 0:te.docs)==null?void 0:oe.source}}};export{p as AutoVertical,S as Clickable,x as Colors,c as Default,m as HideLabels,i as HorizontalForced,d as HorizontalForcedSmall,y as Icons,f as Larger,b as LongLabelsNarrow,u as OnlyCurrentLabel,g as Smaller,l as Vertical,Se as __namedExportsOrder,ue as default};
