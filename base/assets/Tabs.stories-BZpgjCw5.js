var D=Object.defineProperty;var s=(n,u)=>D(n,"name",{value:u,configurable:!0});import{b4 as a,r as F,j as e,ai as T,b3 as b,I as r,d as _}from"./iframe-BInDKnrr.js";import"./preload-helper-WZGGo0DI.js";const z={title:"Komponenter/Navigasjon/Tabs",component:a,tags:["autodocs","ds-override"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tabs/overview)"}}}},i=s(n=>e.jsxs(a,{...n,children:[e.jsxs(a.List,{children:[e.jsx(a.Tab,{value:"soknad",children:"Søknad"}),e.jsx(a.Tab,{value:"dokumenter",children:"Dokumenter"}),e.jsx(a.Tab,{value:"historikk",children:"Historikk"})]}),e.jsx(a.Panel,{value:"soknad",children:"Opplysningene søkeren har fylt ut."}),e.jsx(a.Panel,{value:"dokumenter",children:"Vedlegg og brev i saken."}),e.jsx(a.Panel,{value:"historikk",children:"Hva som er gjort i saken, og av hvem."})]}),"Preview");i.args={defaultValue:"soknad"};const t=s(n=>e.jsxs(a,{...n,children:[e.jsxs(_,{horizontal:!0,justify:"between",align:"center",width:"full",mb:5,children:[e.jsxs(a.List,{children:[e.jsx(a.Tab,{value:"soknad",children:"Søknad"}),e.jsx(a.Tab,{value:"dokumenter",children:"Dokumenter"}),e.jsx(a.Tab,{value:"historikk",children:"Historikk"})]}),e.jsxs(T,{variant:"filled",children:[e.jsx(r,{material:"add"}),"Ny sak"]})]}),e.jsx(a.Panel,{value:"soknad",children:"Opplysningene søkeren har fylt ut."}),e.jsx(a.Panel,{value:"dokumenter",children:"Vedlegg og brev i saken."}),e.jsx(a.Panel,{value:"historikk",children:"Hva som er gjort i saken, og av hvem."})]}),"withButton"),o=s(n=>e.jsxs(a,{...n,children:[e.jsxs(_,{horizontal:!0,justify:"between",align:"center",width:"full",mb:5,children:[e.jsxs(a.List,{children:[e.jsx(a.Tab,{value:"soknad",children:"Søknad"}),e.jsx(a.Tab,{value:"dokumenter",children:"Dokumenter"}),e.jsx(a.Tab,{value:"historikk",children:"Historikk"})]}),e.jsxs(T,{variant:"filled",children:[e.jsx(r,{material:"add"}),"Ny sak"]})]}),e.jsx(a.Panel,{value:"soknad",children:"Opplysningene søkeren har fylt ut."}),e.jsx(a.Panel,{value:"dokumenter",children:"Vedlegg og brev i saken."}),e.jsx(a.Panel,{value:"historikk",children:"Hva som er gjort i saken, og av hvem."})]}),"withoutUnderline");o.args={defaultValue:"soknad",underlined:!1};const l=s(()=>e.jsxs(a,{defaultValue:"soknad",children:[e.jsxs(a.List,{children:[e.jsx(b,{content:"Søknad",children:e.jsx(a.Tab,{value:"soknad",children:e.jsx(r,{material:"description","aria-hidden":!0})})}),e.jsx(b,{content:"Dokumenter",children:e.jsx(a.Tab,{value:"dokumenter",children:e.jsx(r,{material:"folder","aria-hidden":!0})})}),e.jsx(b,{content:"Historikk",children:e.jsx(a.Tab,{value:"historikk",children:e.jsx(r,{material:"history","aria-hidden":!0})})})]}),e.jsx(a.Panel,{value:"soknad",children:"Opplysningene søkeren har fylt ut."}),e.jsx(a.Panel,{value:"dokumenter",children:"Vedlegg og brev i saken."}),e.jsx(a.Panel,{value:"historikk",children:"Hva som er gjort i saken, og av hvem."})]}),"IconsOnly"),d=s(()=>e.jsxs(a,{defaultValue:"soknad",children:[e.jsxs(a.List,{children:[e.jsxs(a.Tab,{value:"soknad",children:[e.jsx(r,{material:"description","aria-hidden":!0}),"Søknad"]}),e.jsxs(a.Tab,{value:"dokumenter",children:[e.jsx(r,{material:"folder","aria-hidden":!0}),"Dokumenter"]}),e.jsxs(a.Tab,{value:"historikk",children:[e.jsx(r,{material:"history","aria-hidden":!0}),"Historikk"]})]}),e.jsx(a.Panel,{value:"soknad",children:"Opplysningene søkeren har fylt ut."}),e.jsx(a.Panel,{value:"dokumenter",children:"Vedlegg og brev i saken."}),e.jsx(a.Panel,{value:"historikk",children:"Hva som er gjort i saken, og av hvem."})]}),"IconsWithText"),k=s(()=>{const[n,u]=F.useState("soknad");return e.jsxs(e.Fragment,{children:[e.jsx(T,{"data-size":"sm",onClick:s(()=>u("historikk"),"onClick"),children:"Vis historikk"}),e.jsx("br",{}),e.jsxs(a,{value:n,onChange:u,children:[e.jsxs(a.List,{children:[e.jsx(a.Tab,{value:"soknad",children:"Søknad"}),e.jsx(a.Tab,{value:"dokumenter",children:"Dokumenter"}),e.jsx(a.Tab,{value:"historikk",children:"Historikk"})]}),e.jsx(a.Panel,{value:"soknad",children:"Opplysningene søkeren har fylt ut."}),e.jsx(a.Panel,{value:"dokumenter",children:"Vedlegg og brev i saken."}),e.jsx(a.Panel,{value:"historikk",children:"Hva som er gjort i saken, og av hvem."})]})]})},"Controlled");i.__docgenInfo={description:"",methods:[],displayName:"Preview"};t.__docgenInfo={description:"",methods:[],displayName:"withButton"};o.__docgenInfo={description:"",methods:[],displayName:"withoutUnderline"};l.__docgenInfo={description:"",methods:[],displayName:"IconsOnly"};d.__docgenInfo={description:"",methods:[],displayName:"IconsWithText"};k.__docgenInfo={description:"",methods:[],displayName:"Controlled"};const E=["Preview","withButton","withoutUnderline","IconsOnly","IconsWithText","Controlled"];var c,h,v;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`args => <Tabs {...args}>
    <Tabs.List>
      <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
      <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
      <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
    </Tabs.List>

    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>`,...(v=(h=i.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var m,g,j;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`args => <Tabs {...args}>
    <Surface horizontal justify="between" align="center" width="full" mb={5}>
      <Tabs.List>
        <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
        <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
        <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
      </Tabs.List>
      <Button variant="filled">
        <Icon material="add" />
        Ny sak
      </Button>
    </Surface>

    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>`,...(j=(g=t.parameters)==null?void 0:g.docs)==null?void 0:j.source}}};var x,p,P;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`args => <Tabs {...args}>
    <Surface horizontal justify="between" align="center" width="full" mb={5}>
      <Tabs.List>
        <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
        <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
        <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
      </Tabs.List>
      <Button variant="filled">
        <Icon material="add" />
        Ny sak
      </Button>
    </Surface>

    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>`,...(P=(p=o.parameters)==null?void 0:p.docs)==null?void 0:P.source}}};var f,y,S;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`() => <Tabs defaultValue="soknad">
    <Tabs.List>
      <Tooltip content="Søknad">
        <Tabs.Tab value="soknad">
          <Icon material="description" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
      <Tooltip content="Dokumenter">
        <Tabs.Tab value="dokumenter">
          <Icon material="folder" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
      <Tooltip content="Historikk">
        <Tabs.Tab value="historikk">
          <Icon material="history" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
    </Tabs.List>
    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>`,...(S=(y=l.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var H,V,I;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`() => <Tabs defaultValue="soknad">
    <Tabs.List>
      <Tabs.Tab value="soknad">
        <Icon material="description" aria-hidden />
        Søknad
      </Tabs.Tab>
      <Tabs.Tab value="dokumenter">
        <Icon material="folder" aria-hidden />
        Dokumenter
      </Tabs.Tab>
      <Tabs.Tab value="historikk">
        <Icon material="history" aria-hidden />
        Historikk
      </Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>`,...(I=(V=d.parameters)==null?void 0:V.docs)==null?void 0:I.source}}};var w,L,O;k.parameters={...k.parameters,docs:{...(w=k.parameters)==null?void 0:w.docs,source:{originalSource:`() => {
  const [value, setValue] = useState('soknad');
  return <>
      <Button data-size="sm" onClick={() => setValue('historikk')}>
        Vis historikk
      </Button>
      <br />
      <Tabs value={value} onChange={setValue}>
        <Tabs.List>
          <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
          <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
          <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
        <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
        <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
      </Tabs>
    </>;
}`,...(O=(L=k.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};export{k as Controlled,l as IconsOnly,d as IconsWithText,i as Preview,E as __namedExportsOrder,z as default,t as withButton,o as withoutUnderline};
