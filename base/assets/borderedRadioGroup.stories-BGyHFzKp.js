var J=Object.defineProperty;var a=(e,r)=>J(e,"name",{value:r,configurable:!0});import{S as M,at as s,r as u,j as t}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const X={title:"Komponenter/Skjema/BorderedRadioGroup",component:s,decorators:[M],tags:["autodocs","kyv"],argTypes:{}},i={label:"Title for group",description:"Description for group",options:[{label:"Option A",value:"option-a"},{label:"Option B",value:"option-b"},{label:"Option C",value:"option-c"}]},d={args:{...i},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},l={args:{...i,options:[{label:"Option A Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.",value:"option-a"},{label:"Option B Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.",value:"option-b"},{label:"Option C Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec odio vitae nunc.",value:"option-c"}]},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},c={args:{...i,description:t.jsxs(t.Fragment,{children:["Description containing a ",t.jsx("a",{href:"#",children:"link"})]})},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},p={args:{...i,error:"This is an error message"},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},g={args:{...i,optional:!0},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},v={args:{...i,optional:"Spesialtilpasset Verdi"},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},m={args:{...i,required:!0},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},V={args:{...i,readonly:!0},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},f={args:{...i,disabled:!0},render:a(e=>{const[r,n]=u.useState(void 0);return t.jsx(s,{...e,value:r,onChange:a(o=>n(o),"onChange")})},"render")},Y=["Default","WithLongOptionText","WithReactElementDescription","WithError","Optional","OptionalText","Required","ReadOnly","Disabled"];var S,h,R;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...defaultProps
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(R=(h=d.parameters)==null?void 0:h.docs)==null?void 0:R.source}}};var C,x,G;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(G=(x=l.parameters)==null?void 0:x.docs)==null?void 0:G.source}}};var b,O,T;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(T=(O=c.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var y,D,j;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    error: 'This is an error message'
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(j=(D=p.parameters)==null?void 0:D.docs)==null?void 0:j.source}}};var B,P,L;g.parameters={...g.parameters,docs:{...(B=g.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(L=(P=g.parameters)==null?void 0:P.docs)==null?void 0:L.source}}};var E,W,k;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    optional: 'Spesialtilpasset Verdi'
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(k=(W=v.parameters)==null?void 0:W.docs)==null?void 0:k.source}}};var q,A,_;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    required: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(_=(A=m.parameters)==null?void 0:A.docs)==null?void 0:_.source}}};var F,K,w;V.parameters={...V.parameters,docs:{...(F=V.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    readonly: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(w=(K=V.parameters)==null?void 0:K.docs)==null?void 0:w.source}}};var z,H,I;f.parameters={...f.parameters,docs:{...(z=f.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    disabled: true
  },
  render: args => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <BorderedRadioGroup {...args} value={value} onChange={v => setValue(v)} />;
  }
}`,...(I=(H=f.parameters)==null?void 0:H.docs)==null?void 0:I.source}}};export{d as Default,f as Disabled,g as Optional,v as OptionalText,V as ReadOnly,m as Required,p as WithError,l as WithLongOptionText,c as WithReactElementDescription,Y as __namedExportsOrder,X as default};
