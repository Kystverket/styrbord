var x=Object.defineProperty;var o=(d,u)=>x(d,"name",{value:u,configurable:!0});import{av as s,j as e,aJ as i,am as b}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const L={title:"Komponenter/Skjema/Fieldset",component:s,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/fieldset/overview)"}}}},r=o(d=>e.jsxs(s,{...d,children:[e.jsx(s.Legend,{children:"Hvilken fjordarm bor du ved?"}),e.jsx(s.Description,{children:"Valget vil hjelpe oss å forbedre innholdet vi viser deg."}),e.jsx(i,{label:"Barsnesfjorden",name:"radio",value:"barsnesfjorden"}),e.jsx(i,{label:"Eidsfjorden",name:"radio",value:"eidsfjorden"}),e.jsx(i,{label:"Ingen av de",name:"radio",value:"ingen-av-de"})]}),"Preview"),a=o(d=>e.jsxs(s,{...d,children:[e.jsx(s.Legend,{children:"Godtar du vilkårene?"}),e.jsx(b,{label:"Ja, jeg godtar"})]}),"WithCheckbox"),n=o(d=>e.jsx(s,{...d,children:e.jsx(s.Legend,{children:e.jsx("h1",{children:"Hvor skal du reise?"})})}),"LegendAsHeading");r.__docgenInfo={description:"",methods:[],displayName:"Preview"};a.__docgenInfo={description:"",methods:[],displayName:"WithCheckbox"};n.__docgenInfo={description:"",methods:[],displayName:"LegendAsHeading"};const _=["Preview","WithCheckbox","LegendAsHeading"];var t,l,c;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`args => <Fieldset {...args}>
    <Fieldset.Legend>Hvilken fjordarm bor du ved?</Fieldset.Legend>
    <Fieldset.Description>Valget vil hjelpe oss å forbedre innholdet vi viser deg.</Fieldset.Description>
    <Radio label="Barsnesfjorden" name="radio" value="barsnesfjorden" />
    <Radio label="Eidsfjorden" name="radio" value="eidsfjorden" />
    <Radio label="Ingen av de" name="radio" value="ingen-av-de" />
  </Fieldset>`,...(c=(l=r.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var g,m,p;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`args => <Fieldset {...args}>
    <Fieldset.Legend>Godtar du vilkårene?</Fieldset.Legend>
    <Checkbox label="Ja, jeg godtar" />
  </Fieldset>`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var j,v,h;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`args => <Fieldset {...args}>
    <Fieldset.Legend>
      <h1>Hvor skal du reise?</h1>
    </Fieldset.Legend>
  </Fieldset>`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{n as LegendAsHeading,r as Preview,a as WithCheckbox,_ as __namedExportsOrder,L as default};
