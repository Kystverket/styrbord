var re=Object.defineProperty;var o=(r,l)=>re(r,"name",{value:l,configurable:!0});import{S as ae,ar as n,j as e,aA as a,d as se}from"./iframe-DnMB3yc0.js";import"./preload-helper-WZGGo0DI.js";const te={title:"Komponenter/Skjema/TextInput",component:n,decorators:[ae],tags:["autodocs","ds-override"],argTypes:{},parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/textfield/overview)"}}}},s={onBlur:o(()=>console.log("onBlur"),"onBlur"),onChange:o(r=>console.log(`onChange value: ${r}`),"onChange"),value:"",label:"This is a label",description:"This is a description"},i={args:s},c={args:{...s,required:!0}},u={args:{...s,optional:!0}},p={args:{...s,optional:"Spesialtilpasset verdi"}},m={args:{...s,placeholder:"placeholder"}},g={args:{...s,error:"error"}},b={args:{...s,disabled:!0}},x={args:{...s,readOnly:!0}},h={args:{...s,loading:!0}},t={render:o(r=>e.jsxs(se,{horizontal:!0,gap:4,align:"start",children:[e.jsx(n,{...r,label:"Optional",optional:!0}),e.jsx(n,{...r,label:"Required",required:!0}),e.jsx(n,{...r,label:"Required with text",required:"Påkrevd"}),e.jsx(n,{...r,label:"Plain"}),e.jsx(n,{...r,label:"Read only",readOnly:!0}),e.jsx(n,{...r,label:"Disabled",disabled:!0})]}),"render"),args:{...s,description:void 0}},d={render:o(r=>e.jsxs(a,{children:[e.jsx(a.Head,{children:e.jsxs(a.Row,{children:[e.jsx(a.HeaderCell,{children:"Eiendom"}),e.jsx(a.HeaderCell,{children:"Gårdsnummer"}),e.jsx(a.HeaderCell,{children:"Bruksnummer"})]})}),e.jsx(a.Body,{children:["Kaia","Moloen"].map(l=>e.jsxs(a.Row,{children:[e.jsx(a.Cell,{children:l}),e.jsx(a.Cell,{children:e.jsx(n,{...r,label:`Gårdsnummer, ${l}`,hideLabel:!0,inputMode:"numeric"})}),e.jsx(a.Cell,{children:e.jsx(n,{...r,label:`Bruksnummer, ${l}`,hideLabel:!0,inputMode:"numeric"})})]},l))})]}),"render"),args:{...s,description:void 0}},de=["Default","Required","Optional","OptionalText","WithPlaceholder","WithError","Disabled","ReadOnly","Loading","LabelSizes","HideLabel"];var T,f,j;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: defaultArgs
}`,...(j=(f=i.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};var C,S,k;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    required: true
  }
}`,...(k=(S=c.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var y,R,v;u.parameters={...u.parameters,docs:{...(y=u.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: true
  }
}`,...(v=(R=u.parameters)==null?void 0:R.docs)==null?void 0:v.source}}};var H,O,q;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi'
  }
}`,...(q=(O=p.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};var A,w,E;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    placeholder: 'placeholder'
  }
}`,...(E=(w=m.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};var L,B,D;g.parameters={...g.parameters,docs:{...(L=g.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'error'
  }
}`,...(D=(B=g.parameters)==null?void 0:B.docs)==null?void 0:D.source}}};var I,M,P;b.parameters={...b.parameters,docs:{...(I=b.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    disabled: true
  }
}`,...(P=(M=b.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var G,$,z;x.parameters={...x.parameters,docs:{...(G=x.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    readOnly: true
  }
}`,...(z=($=x.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var W,K,F;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    loading: true
  }
}`,...(F=(K=h.parameters)==null?void 0:K.docs)==null?void 0:F.source}}};var _,J,N,Q,U;t.parameters={...t.parameters,docs:{...(_=t.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: args => <Surface horizontal gap={4} align="start">
      <TextInput {...args} label="Optional" optional />
      <TextInput {...args} label="Required" required />
      <TextInput {...args} label="Required with text" required="Påkrevd" />
      <TextInput {...args} label="Plain" />
      <TextInput {...args} label="Read only" readOnly />
      <TextInput {...args} label="Disabled" disabled />
    </Surface>,
  args: {
    ...defaultArgs,
    description: undefined
  }
}`,...(N=(J=t.parameters)==null?void 0:J.docs)==null?void 0:N.source},description:{story:`Optional, required and plain side by side, top-aligned, so any height difference in the label row shows.

For obligatoriske felter som ønskes markert med tag, bruker man “warning”-variant.`,...(U=(Q=t.parameters)==null?void 0:Q.docs)==null?void 0:U.description}}};var V,X,Y,Z,ee;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: args => <Table>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Eiendom</Table.HeaderCell>
          <Table.HeaderCell>Gårdsnummer</Table.HeaderCell>
          <Table.HeaderCell>Bruksnummer</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {['Kaia', 'Moloen'].map(eiendom => <Table.Row key={eiendom}>
            <Table.Cell>{eiendom}</Table.Cell>
            <Table.Cell>
              <TextInput {...args} label={\`Gårdsnummer, \${eiendom}\`} hideLabel inputMode="numeric" />
            </Table.Cell>
            <Table.Cell>
              <TextInput {...args} label={\`Bruksnummer, \${eiendom}\`} hideLabel inputMode="numeric" />
            </Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>,
  args: {
    ...defaultArgs,
    description: undefined
  }
}`,...(Y=(X=d.parameters)==null?void 0:X.docs)==null?void 0:Y.source},description:{story:"`hideLabel` skjuler labelen visuelt, men den leses fortsatt opp og er koblet til feltet. Bruk det når\nledeteksten står et annet sted, her i kolonneoverskriften. Gi hver rad en label som skiller den fra de andre.",...(ee=(Z=d.parameters)==null?void 0:Z.docs)==null?void 0:ee.description}}};export{i as Default,b as Disabled,d as HideLabel,t as LabelSizes,h as Loading,u as Optional,p as OptionalText,x as ReadOnly,c as Required,g as WithError,m as WithPlaceholder,de as __namedExportsOrder,te as default};
