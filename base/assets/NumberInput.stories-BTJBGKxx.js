var ge=Object.defineProperty;var l=(e,s)=>ge(e,"name",{value:s,configurable:!0});import{S as pe,j as a,az as n,r as k,aQ as me}from"./iframe-BuGFsjDk.js";import"./preload-helper-WZGGo0DI.js";const ie=l(e=>{const[s,C]=k.useState(e.value),ue=l(o=>{var v;C(o),(v=e.onChange)==null||v.call(e,o),console.log("Wrapper onChange",o)},"onChange");return e.externallyChanging&&k.useEffect(()=>{const o=setInterval(()=>C((s??0)+1),1e3);return()=>clearInterval(o)},[s,e.externallyChanging]),a.jsx(me,{...e,value:s,onChange:ue})},"Wrapper"),xe={title:"Komponenter/Skjema/NumberInput",component:ie,decorators:[pe],tags:["autodocs","ds-override"],argTypes:{}},r={onBlur:l(()=>console.log("onBlur"),"onBlur"),onChange:l(e=>console.log(`onChange value: ${e}`),"onChange"),value:0,label:"This is a label"},d={args:r},c={args:{...r,inputMode:"decimal",suffix:"m"}},i={args:{...r,required:!0}},u={args:{...r,value:null}},g={args:{...r,optional:!0}},p={args:{...r,optional:"Spesialtilpasset verdi"}},m={args:{...r,placeholder:"placeholder",value:void 0}},h={args:{...r,error:"error"}},b={args:{...r,error:!1,readOnly:!0}},f={args:{...r,error:!1,disabled:!0}},x={args:{...r,align:"right",value:123,suffix:"kr"}},T={args:{...r,label:"Value changes every second, wonky behavior is expected",externallyChanging:!0}},t={render:l(e=>a.jsxs(n,{children:[a.jsx(n.Head,{children:a.jsxs(n.Row,{children:[a.jsx(n.HeaderCell,{children:"Tiltak"}),a.jsx(n.HeaderCell,{children:"Kostnad"})]})}),a.jsx(n.Body,{children:["Mudring","Molo","Kai"].map(s=>a.jsxs(n.Row,{children:[a.jsx(n.Cell,{children:s}),a.jsx(n.Cell,{children:a.jsx(ie,{...e,label:`Kostnad, ${s}`,hideLabel:!0,suffix:"kr",align:"right"})})]},s))})]}),"render"),args:r},Te=["Default","Decimal","Required","NullValue","Optional","OptionalText","WithPlaceholder","WithError","ReadOnly","Disabled","AlignRight","ExternalChanges","HideLabel"];var y,S,A;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: defaultArgs
}`,...(A=(S=d.parameters)==null?void 0:S.docs)==null?void 0:A.source}}};var j,R,H;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    inputMode: 'decimal',
    suffix: 'm'
  }
}`,...(H=(R=c.parameters)==null?void 0:R.docs)==null?void 0:H.source}}};var E,O,w;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    required: true
  }
}`,...(w=(O=i.parameters)==null?void 0:O.docs)==null?void 0:w.source}}};var D,K,W;u.parameters={...u.parameters,docs:{...(D=u.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    value: null
  }
}`,...(W=(K=u.parameters)==null?void 0:K.docs)==null?void 0:W.source}}};var B,M,L;g.parameters={...g.parameters,docs:{...(B=g.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: true
  }
}`,...(L=(M=g.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var V,q,I;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi'
  }
}`,...(I=(q=p.parameters)==null?void 0:q.docs)==null?void 0:I.source}}};var N,$,P;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    placeholder: 'placeholder',
    value: undefined
  }
}`,...(P=($=m.parameters)==null?void 0:$.docs)==null?void 0:P.source}}};var _,z,G;h.parameters={...h.parameters,docs:{...(_=h.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'error'
  }
}`,...(G=(z=h.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var Q,F,J;b.parameters={...b.parameters,docs:{...(Q=b.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    readOnly: true
  }
}`,...(J=(F=b.parameters)==null?void 0:F.docs)==null?void 0:J.source}}};var U,X,Y;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: false,
    disabled: true
  }
}`,...(Y=(X=f.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;x.parameters={...x.parameters,docs:{...(Z=x.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    align: 'right',
    value: 123,
    suffix: 'kr'
  }
}`,...(re=(ee=x.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,se,ne;T.parameters={...T.parameters,docs:{...(ae=T.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    label: 'Value changes every second, wonky behavior is expected',
    externallyChanging: true
  }
}`,...(ne=(se=T.parameters)==null?void 0:se.docs)==null?void 0:ne.source}}};var le,oe,te,de,ce;t.parameters={...t.parameters,docs:{...(le=t.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: args => <Table>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Tiltak</Table.HeaderCell>
          <Table.HeaderCell>Kostnad</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {['Mudring', 'Molo', 'Kai'].map(tiltak => <Table.Row key={tiltak}>
            <Table.Cell>{tiltak}</Table.Cell>
            <Table.Cell>
              <Wrapper {...args} label={\`Kostnad, \${tiltak}\`} hideLabel suffix="kr" align="right" />
            </Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>,
  args: defaultArgs
}`,...(te=(oe=t.parameters)==null?void 0:oe.docs)==null?void 0:te.source},description:{story:"`hideLabel` skjuler labelen visuelt, men den leses fortsatt opp og er koblet til feltet. Bruk det når\nledeteksten står et annet sted, her i kolonneoverskriften. Gi hver rad en label som skiller den fra de andre.",...(ce=(de=t.parameters)==null?void 0:de.docs)==null?void 0:ce.description}}};export{x as AlignRight,c as Decimal,d as Default,f as Disabled,T as ExternalChanges,t as HideLabel,u as NullValue,g as Optional,p as OptionalText,b as ReadOnly,i as Required,h as WithError,m as WithPlaceholder,Te as __namedExportsOrder,xe as default};
