import{S as J,at as t,r as s,j as o}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const N={title:"Components/Form/BorderedRadioGroup",component:t,decorators:[J],tags:["autodocs","kyv"],argTypes:{}},u={label:"Title for group",description:"Description for group",options:[{label:"Option A",value:"option-a"},{label:"Option B",value:"option-b"},{label:"Option C",value:"option-c"}]},i={args:{...u},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},d={args:{...u,options:[{label:"Option A Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.",value:"option-a"},{label:"Option B Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.",value:"option-b"},{label:"Option C Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.",value:"option-c"}]},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},l={args:{...u,description:o.jsxs(o.Fragment,{children:["Description containing a ",o.jsx("a",{href:"#",children:"link"})]})},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},c={args:{...u,error:"This is an error message"},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},p={args:{...u,optional:!0},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},g={args:{...u,optional:"Spesialtilpasset Verdi"},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},v={args:{...u,required:!0},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},m={args:{...u,readonly:!0},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},V={args:{...u,disabled:!0},render:e=>{const[r,a]=s.useState(void 0);return o.jsx(t,{...e,value:r,onChange:n=>a(n)})}},Q=["Default","WithLongOptionText","WithReactElementDescription","WithError","Optional","OptionalText","Required","ReadOnly","Disabled"];var f,S,h;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...defaultProps
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(h=(S=i.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};var R,C,x;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    options: [{
      label: 'Option A Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.',
      value: 'option-a'
    }, {
      label: 'Option B Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.',
      value: 'option-b'
    }, {
      label: 'Option C Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.',
      value: 'option-c'
    }]
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(x=(C=d.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var G,b,O;l.parameters={...l.parameters,docs:{...(G=l.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    description: <>
        Description containing a <a href="#">link</a>
      </>
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(O=(b=l.parameters)==null?void 0:b.docs)==null?void 0:O.source}}};var T,y,D;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    error: 'This is an error message'
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(D=(y=c.parameters)==null?void 0:y.docs)==null?void 0:D.source}}};var B,j,P;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(P=(j=p.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};var L,E,W;g.parameters={...g.parameters,docs:{...(L=g.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: 'Spesialtilpasset Verdi'
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(W=(E=g.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};var q,k,A;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(A=(k=v.parameters)==null?void 0:k.docs)==null?void 0:A.source}}};var F,_,w;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    readonly: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(w=(_=m.parameters)==null?void 0:_.docs)==null?void 0:w.source}}};var z,H,I;V.parameters={...V.parameters,docs:{...(z=V.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    disabled: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(I=(H=V.parameters)==null?void 0:H.docs)==null?void 0:I.source}}};export{i as Default,V as Disabled,p as Optional,g as OptionalText,m as ReadOnly,v as Required,c as WithError,d as WithLongOptionText,l as WithReactElementDescription,Q as __namedExportsOrder,N as default};
