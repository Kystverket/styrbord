var m=Object.defineProperty;var l=(e,g)=>m(e,"name",{value:g,configurable:!0});import{j as a,P as p,b4 as s,I as n,ai as i,al as t}from"./iframe-DnMB3yc0.js";import"./preload-helper-WZGGo0DI.js";const j={title:"Verktøy/Test: ikonvekt"},v=["sm","md","lg"],r=l(()=>a.jsx("div",{style:{display:"grid",gap:"var(--ds-size-8)"},children:v.map(e=>a.jsxs("section",{"data-size":e,style:{display:"grid",gap:"var(--ds-size-4)"},children:[a.jsx(p,{children:a.jsx("strong",{children:e})}),a.jsx(s,{defaultValue:"soknad",children:a.jsxs(s.List,{children:[a.jsxs(s.Tab,{value:"soknad",children:[a.jsx(n,{material:"description"}),"Søknad"]}),a.jsxs(s.Tab,{value:"dokumenter",children:[a.jsx(n,{material:"folder"}),"Dokumenter"]}),a.jsxs(s.Tab,{value:"historikk",children:[a.jsx(n,{material:"history"}),"Historikk"]})]})}),a.jsxs("div",{style:{display:"flex",gap:"var(--ds-size-2)",flexWrap:"wrap"},children:[a.jsxs(i,{variant:"filled",size:e,children:[a.jsx(n,{material:"file_save"}),"Lagre"]}),a.jsxs(i,{variant:"outline",size:e,children:[a.jsx(n,{material:"add"}),"Legg til"]}),a.jsxs(i,{variant:"ghost",size:e,children:[a.jsx(n,{material:"edit"}),"Rediger"]}),a.jsx(i,{variant:"outline",size:e,"aria-label":"Slett",children:a.jsx(n,{material:"delete"})}),a.jsx(i,{variant:"ghost",size:e,"aria-label":"Flere valg",children:a.jsx(n,{material:"more_vert"})})]}),a.jsxs("div",{style:{display:"flex",gap:"var(--ds-size-2)",flexWrap:"wrap"},children:[a.jsx(t,{icon:"check_circle",children:"Godkjent"}),a.jsx(t,{icon:"calendar_month",children:"12. desember"}),a.jsx(t,{icon:"anchor",children:"Havn"})]})]},e))}),"Sammenligning");r.__docgenInfo={description:"",methods:[],displayName:"Sammenligning"};const T=["Sammenligning"];var d,o,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`() => <div style={{
  display: 'grid',
  gap: 'var(--ds-size-8)'
}}>
    {sizes.map(size => <section key={size} data-size={size} style={{
    display: 'grid',
    gap: 'var(--ds-size-4)'
  }}>
        <Paragraph>
          <strong>{size}</strong>
        </Paragraph>
        <Tabs defaultValue="soknad">
          <Tabs.List>
            <Tabs.Tab value="soknad">
              <Icon material="description" />
              Søknad
            </Tabs.Tab>
            <Tabs.Tab value="dokumenter">
              <Icon material="folder" />
              Dokumenter
            </Tabs.Tab>
            <Tabs.Tab value="historikk">
              <Icon material="history" />
              Historikk
            </Tabs.Tab>
          </Tabs.List>
        </Tabs>
        <div style={{
      display: 'flex',
      gap: 'var(--ds-size-2)',
      flexWrap: 'wrap'
    }}>
          <Button variant="filled" size={size}>
            <Icon material="file_save" />
            Lagre
          </Button>
          <Button variant="outline" size={size}>
            <Icon material="add" />
            Legg til
          </Button>
          <Button variant="ghost" size={size}>
            <Icon material="edit" />
            Rediger
          </Button>
          <Button variant="outline" size={size} aria-label="Slett">
            <Icon material="delete" />
          </Button>
          <Button variant="ghost" size={size} aria-label="Flere valg">
            <Icon material="more_vert" />
          </Button>
        </div>
        <div style={{
      display: 'flex',
      gap: 'var(--ds-size-2)',
      flexWrap: 'wrap'
    }}>
          <Tag icon="check_circle">Godkjent</Tag>
          <Tag icon="calendar_month">12. desember</Tag>
          <Tag icon="anchor">Havn</Tag>
        </div>
      </section>)}
  </div>`,...(c=(o=r.parameters)==null?void 0:o.docs)==null?void 0:c.source}}};export{r as Sammenligning,T as __namedExportsOrder,j as default};
