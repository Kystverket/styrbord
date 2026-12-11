var V=Object.defineProperty;var l=(s,b)=>V(s,"name",{value:b,configurable:!0});import{b2 as a,r as C,j as e,ah as T,I as n,b1 as d,d as N}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const U={title:"Komponenter/Navigasjon/Tabs",component:a,tags:["autodocs","ds-override"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tabs/overview)"}}}},r=l(s=>e.jsxs(a,{...s,children:[e.jsxs(a.List,{children:[e.jsx(a.Tab,{value:"value1",children:"Tab 1"}),e.jsx(a.Tab,{value:"value2",children:"Tab 2"}),e.jsx(a.Tab,{value:"value3",children:"Tab 3"})]}),e.jsx(a.Panel,{value:"value1",children:"content 1"}),e.jsx(a.Panel,{value:"value2",children:"content 2"}),e.jsx(a.Panel,{value:"value3",children:"content 3"})]}),"Preview");r.args={defaultValue:"value1"};const i=l(s=>e.jsxs(a,{...s,children:[e.jsxs(N,{horizontal:!0,justify:"between",align:"center",width:"full",mb:5,children:[e.jsxs(a.List,{children:[e.jsx(a.Tab,{value:"value1",children:"Tab 1"}),e.jsx(a.Tab,{value:"value2",children:"Tab 2"}),e.jsx(a.Tab,{value:"value3",children:"Tab 3"})]}),e.jsxs(T,{variant:"filled",children:[e.jsx(n,{material:"add"}),"Ny sak"]})]}),e.jsx(a.Panel,{value:"value1",children:"content 1"}),e.jsx(a.Panel,{value:"value2",children:"content 2"}),e.jsx(a.Panel,{value:"value3",children:"content 3"})]}),"withButton"),t=l(s=>e.jsxs(a,{...s,children:[e.jsxs(N,{horizontal:!0,justify:"between",align:"center",width:"full",mb:5,children:[e.jsxs(a.List,{children:[e.jsx(a.Tab,{value:"value1",children:"Tab 1"}),e.jsx(a.Tab,{value:"value2",children:"Tab 2"}),e.jsx(a.Tab,{value:"value3",children:"Tab 3"})]}),e.jsxs(T,{variant:"filled",children:[e.jsx(n,{material:"add"}),"Ny sak"]})]}),e.jsx(a.Panel,{value:"value1",children:"content 1"}),e.jsx(a.Panel,{value:"value2",children:"content 2"}),e.jsx(a.Panel,{value:"value3",children:"content 3"})]}),"withoutUnderline");t.args={defaultValue:"value1",underlined:!1};const o=l(()=>e.jsxs(a,{defaultValue:"car",children:[e.jsxs(a.List,{children:[e.jsx(d,{content:"Dine biler",children:e.jsx(a.Tab,{value:"car",children:e.jsx(n,{material:"calendar_month","aria-hidden":!0})})}),e.jsx(d,{content:"Dine sykler",children:e.jsx(a.Tab,{value:"bicycle",children:e.jsx(n,{material:"error","aria-hidden":!0})})}),e.jsx(d,{content:"Dine motorsykler",children:e.jsx(a.Tab,{value:"motorcycle",children:e.jsx(n,{material:"lightbulb","aria-hidden":!0})})})]}),e.jsx(a.Panel,{value:"car",children:"Du har ingen av denne typen registrert hos oss"}),e.jsx(a.Panel,{value:"bicycle",children:"Du har ingen av denne typen registrert hos oss"}),e.jsx(a.Panel,{value:"motorcycle",children:"Du har ingen av denne typen registrert hos oss"})]}),"IconsOnly"),c=l(()=>e.jsxs(a,{defaultValue:"car",children:[e.jsxs(a.List,{children:[e.jsxs(a.Tab,{value:"car",children:[e.jsx(n,{material:"person_add","aria-hidden":!0}),"Biler"]}),e.jsxs(a.Tab,{value:"bicycle",children:[e.jsx(n,{material:"error","aria-hidden":!0}),"Sykler"]}),e.jsxs(a.Tab,{value:"motorcycle",children:[e.jsx(n,{material:"lightbulb","aria-hidden":!0}),"Motorsykler"]})]}),e.jsx(a.Panel,{value:"car",children:"Du har ingen av denne typen registrert hos oss"}),e.jsx(a.Panel,{value:"bicycle",children:"Du har ingen av denne typen registrert hos oss"}),e.jsx(a.Panel,{value:"motorcycle",children:"Du har ingen av denne typen registrert hos oss"})]}),"IconsWithText"),u=l(()=>{const[s,b]=C.useState("value1");return e.jsxs(e.Fragment,{children:[e.jsx(T,{"data-size":"sm",onClick:l(()=>b("value3"),"onClick"),children:"Choose Tab 3"}),e.jsx("br",{}),e.jsxs(a,{value:s,onChange:b,children:[e.jsxs(a.List,{children:[e.jsxs(a.Tab,{value:"value1",children:[e.jsx(n,{material:"person","aria-hidden":!0}),"Tab 1"]}),e.jsxs(a.Tab,{value:"value2",children:[e.jsx(n,{material:"chevron_left","aria-hidden":!0}),"Tab 2"]}),e.jsxs(a.Tab,{value:"value3",children:[e.jsx(n,{material:"pending_actions","aria-hidden":!0}),"Tab 3"]})]}),e.jsx(a.Panel,{value:"value1",children:"content 1"}),e.jsx(a.Panel,{value:"value2",children:"content 2"}),e.jsx(a.Panel,{value:"value3",children:"content 3"})]})]})},"Controlled");r.__docgenInfo={description:"",methods:[],displayName:"Preview"};i.__docgenInfo={description:"",methods:[],displayName:"withButton"};t.__docgenInfo={description:"",methods:[],displayName:"withoutUnderline"};o.__docgenInfo={description:"",methods:[],displayName:"IconsOnly"};c.__docgenInfo={description:"",methods:[],displayName:"IconsWithText"};u.__docgenInfo={description:"",methods:[],displayName:"Controlled"};const W=["Preview","withButton","withoutUnderline","IconsOnly","IconsWithText","Controlled"];var v,h,m;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`args => <Tabs {...args}>
    <Tabs.List>
      <Tabs.Tab value="value1">Tab 1</Tabs.Tab>
      <Tabs.Tab value="value2">Tab 2</Tabs.Tab>
      <Tabs.Tab value="value3">Tab 3</Tabs.Tab>
    </Tabs.List>

    <Tabs.Panel value="value1">content 1</Tabs.Panel>
    <Tabs.Panel value="value2">content 2</Tabs.Panel>
    <Tabs.Panel value="value3">content 3</Tabs.Panel>
  </Tabs>`,...(m=(h=r.parameters)==null?void 0:h.docs)==null?void 0:m.source}}};var j,x,p;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`args => <Tabs {...args}>
    <Surface horizontal justify="between" align="center" width="full" mb={5}>
      <Tabs.List>
        <Tabs.Tab value="value1">Tab 1</Tabs.Tab>
        <Tabs.Tab value="value2">Tab 2</Tabs.Tab>
        <Tabs.Tab value="value3">Tab 3</Tabs.Tab>
      </Tabs.List>
      <Button variant="filled">
        <Icon material="add" />
        Ny sak
      </Button>
    </Surface>

    <Tabs.Panel value="value1">content 1</Tabs.Panel>
    <Tabs.Panel value="value2">content 2</Tabs.Panel>
    <Tabs.Panel value="value3">content 3</Tabs.Panel>
  </Tabs>`,...(p=(x=i.parameters)==null?void 0:x.docs)==null?void 0:p.source}}};var g,P,y;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`args => <Tabs {...args}>
    <Surface horizontal justify="between" align="center" width="full" mb={5}>
      <Tabs.List>
        <Tabs.Tab value="value1">Tab 1</Tabs.Tab>
        <Tabs.Tab value="value2">Tab 2</Tabs.Tab>
        <Tabs.Tab value="value3">Tab 3</Tabs.Tab>
      </Tabs.List>
      <Button variant="filled">
        <Icon material="add" />
        Ny sak
      </Button>
    </Surface>

    <Tabs.Panel value="value1">content 1</Tabs.Panel>
    <Tabs.Panel value="value2">content 2</Tabs.Panel>
    <Tabs.Panel value="value3">content 3</Tabs.Panel>
  </Tabs>`,...(y=(P=t.parameters)==null?void 0:P.docs)==null?void 0:y.source}}};var f,I,_;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`() => <Tabs defaultValue="car">
    <Tabs.List>
      <Tooltip content="Dine biler">
        <Tabs.Tab value="car">
          <Icon material="calendar_month" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
      <Tooltip content="Dine sykler">
        <Tabs.Tab value="bicycle">
          <Icon material="error" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
      <Tooltip content="Dine motorsykler">
        <Tabs.Tab value="motorcycle">
          <Icon material="lightbulb" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
    </Tabs.List>
    <Tabs.Panel value="car">Du har ingen av denne typen registrert hos oss</Tabs.Panel>
    <Tabs.Panel value="bicycle">Du har ingen av denne typen registrert hos oss</Tabs.Panel>
    <Tabs.Panel value="motorcycle">Du har ingen av denne typen registrert hos oss</Tabs.Panel>
  </Tabs>`,...(_=(I=o.parameters)==null?void 0:I.docs)==null?void 0:_.source}}};var D,w,L;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`() => <Tabs defaultValue="car">
    <Tabs.List>
      <Tabs.Tab value="car">
        <Icon material="person_add" aria-hidden />
        Biler
      </Tabs.Tab>

      <Tabs.Tab value="bicycle">
        <Icon material="error" aria-hidden />
        Sykler
      </Tabs.Tab>

      <Tabs.Tab value="motorcycle">
        <Icon material="lightbulb" aria-hidden />
        Motorsykler
      </Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="car">Du har ingen av denne typen registrert hos oss</Tabs.Panel>
    <Tabs.Panel value="bicycle">Du har ingen av denne typen registrert hos oss</Tabs.Panel>
    <Tabs.Panel value="motorcycle">Du har ingen av denne typen registrert hos oss</Tabs.Panel>
  </Tabs>`,...(L=(w=c.parameters)==null?void 0:w.docs)==null?void 0:L.source}}};var k,S,B;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`() => {
  const [value, setValue] = useState('value1');
  return <>
      <Button data-size="sm" onClick={() => setValue('value3')}>
        Choose Tab 3
      </Button>
      <br />
      <Tabs value={value} onChange={setValue}>
        <Tabs.List>
          <Tabs.Tab value="value1">
            <Icon material="person" aria-hidden />
            Tab 1
          </Tabs.Tab>
          <Tabs.Tab value="value2">
            <Icon material="chevron_left" aria-hidden />
            Tab 2
          </Tabs.Tab>
          <Tabs.Tab value="value3">
            <Icon material="pending_actions" aria-hidden />
            Tab 3
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="value1">content 1</Tabs.Panel>
        <Tabs.Panel value="value2">content 2</Tabs.Panel>
        <Tabs.Panel value="value3">content 3</Tabs.Panel>
      </Tabs>
    </>;
}`,...(B=(S=u.parameters)==null?void 0:S.docs)==null?void 0:B.source}}};export{u as Controlled,o as IconsOnly,c as IconsWithText,r as Preview,W as __namedExportsOrder,U as default,i as withButton,t as withoutUnderline};
