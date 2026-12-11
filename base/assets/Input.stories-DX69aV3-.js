var W=Object.defineProperty;var s=(r,l)=>W(r,"name",{value:l,configurable:!0});import{aH as t,r as P,j as e,H as y,aF as u,aG as c,aw as B,ax as M,P as A,ah as J}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const U={title:"Komponenter/Skjema/Input",component:t,tags:["autodocs","ds"],argTypes:{role:{control:"radio",options:["checkbox","switch"],if:{arg:"type",eq:"checkbox"}}},decorators:[r=>e.jsx("div",{style:{display:"flex",gap:"var(--ds-size-2)",flexDirection:"column"},children:e.jsx(r,{})})],parameters:{a11y:{config:{rules:[{id:"color-contrast",selector:":read-only"}]}},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/input/overview)"}}}},h={args:{"aria-invalid":!1,disabled:!1,readOnly:!1,type:"text",role:"checkbox",name:"inputs"},render:s(r=>(r.role!=="switch"&&(r.role=void 0),e.jsx(t,{...r,"aria-label":"input"})),"render")},g={args:{size:10},render:s(r=>e.jsxs(u,{children:[e.jsx(c,{children:"Input with size"}),e.jsx(t,{...r})]}),"render")},m=s(r=>{const[l,n]=P.useState();return e.jsxs(e.Fragment,{children:[e.jsxs(u,{children:[e.jsx(c,{children:"Kontroller meg!"}),e.jsx(t,{value:l,onChange:s(a=>n(a.target.value),"onChange"),...r})]}),e.jsxs("div",{children:[e.jsx(M,{}),e.jsxs(A,{style:{margin:"var(--ds-size-2) 0"},children:["Du har skrevet inn: ",l]}),e.jsx(J,{onClick:s(()=>n("Kake"),"onClick"),children:"Jeg vil ha Kake"})]})]})},"Controlled"),v=["sm","md","lg"],k={sm:"Small",md:"Medium",lg:"Large"},o=s(r=>{const l=[{label:"Default",props:{}},{label:"Disabled",props:{disabled:!0}},{label:"Invalid",props:{"aria-invalid":!0}},{label:"Read-only",props:{readOnly:!0}}];return e.jsx("div",{children:v.map(n=>e.jsxs("div",{"data-size":n,style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"1rem",maxWidth:"90vw"},children:[e.jsx(y,{"data-size":"2xs",style:{gridColumn:"1 / -1"},children:k[n]}),l.map(a=>e.jsxs(u,{children:[e.jsx(c,{children:a.label}),e.jsx(t,{...r,name:`${n}-${a.label.toLowerCase()}`,...a.props,"data-size":n}),a.label==="Invalid"&&e.jsx(B,{children:"Feilmelding"})]},a.label))]},n))})},"Text");o.args={value:"Value"};const p=s(r=>{const l=[{label:"Default",props:{}},{label:"Checked",props:{defaultChecked:!0}},{label:"Disabled",props:{disabled:!0}},{label:"Disabled checked",props:{disabled:!0,defaultChecked:!0}},{label:"Invalid",props:{"aria-invalid":!0}},{label:"Invalid checked",props:{"aria-invalid":!0,defaultChecked:!0}},{label:"Read-only",props:{readOnly:!0}},{label:"Read-only checked",props:{readOnly:!0,defaultChecked:!0}}];return e.jsx("div",{children:v.map(n=>e.jsxs("div",{"data-size":n,style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"1rem",maxWidth:"90vw"},children:[e.jsx(y,{"data-size":"2xs",style:{gridColumn:"1 / -1",marginTop:16},children:k[n]}),l.map(a=>e.jsxs(u,{children:[e.jsx(t,{...r,name:`${n}-${a.label.split(" ")[0]}`,...a.props}),e.jsx(c,{children:a.label})]},a.label))]},n))})},"Radio");p.args={type:"radio"};const d=s(function(l){P.useEffect(()=>{for(const a of document.getElementsByTagName("input"))a.hasAttribute("data-indeterminate")&&(a.indeterminate=!0)});const n=[{label:"Default",props:{}},{label:"Checked",props:{defaultChecked:!0}},{label:"Indeterminate",props:{"data-indeterminate":!0}},{label:"Disabled",props:{disabled:!0}},{label:"Disabled checked",props:{disabled:!0,defaultChecked:!0}},{label:"Disabled indeterminate",props:{disabled:!0,"data-indeterminate":!0}},{label:"Invalid",props:{"aria-invalid":!0}},{label:"Invalid checked",props:{"aria-invalid":!0,defaultChecked:!0}},{label:"Invalid indeterminate",props:{"aria-invalid":!0,"data-indeterminate":!0}},{label:"Read-only",props:{readOnly:!0}},{label:"Read-only checked",props:{readOnly:!0,defaultChecked:!0}},{label:"Read-only indeterminate",props:{readOnly:!0,"data-indeterminate":!0}}];return e.jsx(e.Fragment,{children:v.map(a=>e.jsxs("div",{"data-size":a,style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"1rem"},children:[e.jsx(y,{"data-size":"2xs",style:{gridColumn:"1 / -1"},children:k[a]}),n.map(b=>e.jsxs(u,{children:[e.jsx(t,{...l,name:`${a}-${b.label.toLowerCase().replace(" ","-")}`,...b.props}),e.jsx(c,{children:b.label})]},b.label))]},a))})},"Render");d.args={type:"checkbox"};d.parameters={customStyles:{display:"grid",gap:"2rem"}};const i=s(r=>{const l=[{label:"Default",props:{}},{label:"Checked",props:{defaultChecked:!0}},{label:"Disabled",props:{disabled:!0}},{label:"Disabled checked",props:{disabled:!0,defaultChecked:!0}},{label:"Read-only",props:{readOnly:!0}},{label:"Read-only checked",props:{readOnly:!0,defaultChecked:!0}}];return e.jsx(e.Fragment,{children:v.map(n=>e.jsxs("div",{"data-size":n,style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"1rem",maxWidth:"90vw"},children:[e.jsx(y,{"data-size":"2xs",style:{gridColumn:"1 / -1"},children:k[n]}),l.map(a=>e.jsxs(u,{children:[e.jsx(t,{...r,name:`${n}-${a.label.toLowerCase().replace(" ","-")}`,...a.props}),e.jsx(c,{children:a.label})]},a.label))]},n))})},"Switch");i.args={type:"checkbox",role:"switch"};i.parameters={customStyles:{display:"grid",gap:"2rem"}};m.__docgenInfo={description:"",methods:[],displayName:"Controlled"};o.__docgenInfo={description:"",methods:[],displayName:"Text"};p.__docgenInfo={description:"",methods:[],displayName:"Radio"};d.__docgenInfo={description:"",methods:[],displayName:"Checkbox"};i.__docgenInfo={description:"",methods:[],displayName:"Switch"};const X=["Preview","HtmlSize","Controlled","Text","Radio","Checkbox","Switch"];var x,f,C;h.parameters={...h.parameters,docs:{...(x=h.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    'aria-invalid': false,
    disabled: false,
    readOnly: false,
    type: 'text',
    role: 'checkbox',
    name: 'inputs'
  },
  render: args => {
    if (args.role !== 'switch') args.role = undefined; // Ensure we only keep switch role in storybook

    return <Input {...args} aria-label="input" />;
  }
}`,...(C=(f=h.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var z,j,I;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    size: 10
  },
  render: args => <Field>
      <Label>Input with size</Label>
      <Input {...args} />
    </Field>
}`,...(I=(j=g.parameters)==null?void 0:j.docs)==null?void 0:I.source}}};var D,w,R;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string>();
  return <>
      <Field>
        <Label>Kontroller meg!</Label>
        <Input value={value} onChange={e => setValue(e.target.value)} {...args} />
      </Field>
      <div>
        <Divider />

        <Paragraph style={{
        margin: 'var(--ds-size-2) 0'
      }}>Du har skrevet inn: {value}</Paragraph>
        <Button onClick={() => setValue('Kake')}>Jeg vil ha Kake</Button>
      </div>
    </>;
}`,...(R=(w=m.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var L,F,O;o.parameters={...o.parameters,docs:{...(L=o.parameters)==null?void 0:L.docs,source:{originalSource:`args => {
  const states = [{
    label: 'Default',
    props: {}
  }, {
    label: 'Disabled',
    props: {
      disabled: true
    }
  }, {
    label: 'Invalid',
    props: {
      'aria-invalid': true
    }
  }, {
    label: 'Read-only',
    props: {
      readOnly: true
    }
  }];
  return <div>
      {sizes.map(size => <div key={size} data-size={size} style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '1rem',
      maxWidth: '90vw'
    }}>
          <Heading data-size="2xs" style={{
        gridColumn: '1 / -1'
      }}>
            {sizenames[size]}
          </Heading>
          {states.map(state => <Field key={state.label}>
              <Label>{state.label}</Label>
              <Input {...args} name={\`\${size}-\${state.label.toLowerCase()}\`} {...state.props} data-size={size} />
              {state.label === 'Invalid' && <ValidationMessage>Feilmelding</ValidationMessage>}
            </Field>)}
        </div>)}
    </div>;
}`,...(O=(F=o.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var S,T,$;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`args => {
  const states = [{
    label: 'Default',
    props: {}
  }, {
    label: 'Checked',
    props: {
      defaultChecked: true
    }
  }, {
    label: 'Disabled',
    props: {
      disabled: true
    }
  }, {
    label: 'Disabled checked',
    props: {
      disabled: true,
      defaultChecked: true
    }
  }, {
    label: 'Invalid',
    props: {
      'aria-invalid': true
    }
  }, {
    label: 'Invalid checked',
    props: {
      'aria-invalid': true,
      defaultChecked: true
    }
  }, {
    label: 'Read-only',
    props: {
      readOnly: true
    }
  }, {
    label: 'Read-only checked',
    props: {
      readOnly: true,
      defaultChecked: true
    }
  }];
  return <div>
      {sizes.map(size => <div key={size} data-size={size} style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem',
      maxWidth: '90vw'
    }}>
          <Heading data-size="2xs" style={{
        gridColumn: '1 / -1',
        marginTop: 16
      }}>
            {sizenames[size]}
          </Heading>
          {states.map(state => <Field key={state.label}>
              <Input {...args} name={\`\${size}-\${state.label.split(' ')[0]}\`} // As states are demonstrated in pairs
        {...state.props} />
              <Label>{state.label}</Label>
            </Field>)}
        </div>)}
    </div>;
}`,...($=(T=p.parameters)==null?void 0:T.docs)==null?void 0:$.source}}};var H,_,E;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`function Render(args) {
  useEffect(() => {
    for (const input of document.getElementsByTagName('input')) {
      if (input.hasAttribute('data-indeterminate')) input.indeterminate = true;
    }
  }); // Intentionally run on every render

  const states = [{
    label: 'Default',
    props: {}
  }, {
    label: 'Checked',
    props: {
      defaultChecked: true
    }
  }, {
    label: 'Indeterminate',
    props: {
      'data-indeterminate': true
    }
  }, {
    label: 'Disabled',
    props: {
      disabled: true
    }
  }, {
    label: 'Disabled checked',
    props: {
      disabled: true,
      defaultChecked: true
    }
  }, {
    label: 'Disabled indeterminate',
    props: {
      disabled: true,
      'data-indeterminate': true
    }
  }, {
    label: 'Invalid',
    props: {
      'aria-invalid': true
    }
  }, {
    label: 'Invalid checked',
    props: {
      'aria-invalid': true,
      defaultChecked: true
    }
  }, {
    label: 'Invalid indeterminate',
    props: {
      'aria-invalid': true,
      'data-indeterminate': true
    }
  }, {
    label: 'Read-only',
    props: {
      readOnly: true
    }
  }, {
    label: 'Read-only checked',
    props: {
      readOnly: true,
      defaultChecked: true
    }
  }, {
    label: 'Read-only indeterminate',
    props: {
      readOnly: true,
      'data-indeterminate': true
    }
  }];
  return <>
      {sizes.map(size => <div key={size} data-size={size} style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '1rem'
    }}>
          <Heading data-size="2xs" style={{
        gridColumn: '1 / -1'
      }}>
            {sizenames[size]}
          </Heading>
          {states.map(state => <Field key={state.label}>
              <Input {...args} name={\`\${size}-\${state.label.toLowerCase().replace(' ', '-')}\`} {...state.props} />
              <Label>{state.label}</Label>
            </Field>)}
        </div>)}
    </>;
}`,...(E=(_=d.parameters)==null?void 0:_.docs)==null?void 0:E.source}}};var V,K,N;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`args => {
  const states = [{
    label: 'Default',
    props: {}
  }, {
    label: 'Checked',
    props: {
      defaultChecked: true
    }
  }, {
    label: 'Disabled',
    props: {
      disabled: true
    }
  }, {
    label: 'Disabled checked',
    props: {
      disabled: true,
      defaultChecked: true
    }
  },
  /* { label: 'Invalid', props: { 'aria-invalid': 'true' } },
  {
    label: 'Invalid checked',
    props: { 'aria-invalid': 'true', defaultChecked: true },
  }, */
  {
    label: 'Read-only',
    props: {
      readOnly: true
    }
  }, {
    label: 'Read-only checked',
    props: {
      readOnly: true,
      defaultChecked: true
    }
  }];
  return <>
      {sizes.map(size => <div key={size} data-size={size} style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem',
      maxWidth: '90vw'
    }}>
          <Heading data-size="2xs" style={{
        gridColumn: '1 / -1'
      }}>
            {sizenames[size]}
          </Heading>
          {states.map(state => <Field key={state.label}>
              <Input {...args} name={\`\${size}-\${state.label.toLowerCase().replace(' ', '-')}\`} {...state.props} />
              <Label>{state.label}</Label>
            </Field>)}
        </div>)}
    </>;
}`,...(N=(K=i.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};export{d as Checkbox,m as Controlled,g as HtmlSize,h as Preview,p as Radio,i as Switch,o as Text,X as __namedExportsOrder,U as default};
