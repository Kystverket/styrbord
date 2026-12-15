var xe=Object.defineProperty;var a=(o,n)=>xe(o,"name",{value:n,configurable:!0});import{S as Pe,bv as je,j as e,bw as He,bx as Ie,I as De,aV as Ae,by as Be,bz as we,bA as Oe,bB as Se,bg as Ne,d as Le,ap as h}from"./iframe-BuGFsjDk.js";import{c as Me}from"./Cat 3-BufVA38a.js";import"./preload-helper-WZGGo0DI.js";const ze={title:"Sideoppsett/Header",component:je,decorators:[Pe],tags:["autodocs","kyv"],argTypes:{logo:{control:{type:"object"}}}},he={logo:{product:"Saksbehandling",url:"/"},applications:[{id:"sak",name:"Saksbehandling",icon:"data_table"},{id:"is",name:"Ismelding",icon:"severe_cold"},{id:"hoer",name:"Høring",icon:"export_notes"},{id:"dev",name:"Utvikling",icon:"anchor"}],links:[{applicationId:"sak",position:"main",label:"Arbeidsliste",url:"#"},{applicationId:"sak",position:"main",label:"Alle saker",url:"#"},{applicationId:"dev",position:"main",label:"Innsendinger",url:"#"},{applicationId:"dev",position:"main",label:"Tilbakemeldinger",url:"#"},{applicationId:"hoer",position:"main",label:"Høring",url:"#"},{applicationId:"is",position:"main",label:"Ismelding",url:"#"},{position:"main",label:"Saksbehandlere",url:"#"},{position:"profile",icon:"person",label:"Min side",url:"#"}],profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning"},logoutHandler:a(()=>alert("Logger ut"),"logoutHandler")},l={args:he,decorators:[o=>e.jsx("div",{style:{marginBottom:"150px"},children:e.jsx(Se.Provider,{value:{applicationId:"sak"},children:e.jsx(o,{})})})]},i={args:he,decorators:[o=>e.jsx("div",{style:{marginBottom:"150px"},children:e.jsx(Se.Provider,{value:{applicationId:"dev"},children:e.jsx(o,{})})})]},r={logo:{url:"#"}},d={args:{...r,logo:{...r.logo}}},p={args:{...r,logo:{...r.logo,title:"Styrbord"}}},c={args:{...r,logo:{...r.logo,product:"Datakatalog"}}},g={args:{...r,logo:{...r.logo,product:"Fyr"}}},m={args:{...r,logo:{...r.logo,product:"Historisk AIS"}}},u={args:{...r,logo:{...r.logo,product:"Maritim Sikring"}}},v={args:{...r,logo:{...r.logo,product:"Selvbetjening"}}},k={args:{...r,links:[{icon:"anchor",label:"Kystverket",url:"https://kystverket.no"},{icon:"settings",label:"Settings",url:"#"}],profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning"},logoutHandler:a(()=>alert("Logger ut"),"logoutHandler")},decorators:[o=>e.jsx("div",{style:{marginBottom:"300px"},children:e.jsx(o,{})})]},y={args:{...r,links:[{icon:"anchor",label:"Kystverket",url:"https://kystverket.no"},{icon:"settings",label:"Settings",url:"#"}],logoutHandler:a(()=>alert("Logger ut"),"logoutHandler")}},f={args:{...r,profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning"}},decorators:[o=>e.jsx("div",{style:{marginBottom:"150px"},children:e.jsx(o,{})})]},b={args:{...r,profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning",image:Me}},decorators:[o=>e.jsx("div",{style:{marginBottom:"150px"},children:e.jsx(o,{})})]},t={args:{...r,profile:{id:"a3f1c9e2",name:"Ola Nordmann",department:"Hav- og kystforvaltning"}},decorators:[o=>e.jsxs(Ne,{auto:"solid","auto-reserved-seed":"a3f1c9e2",children:[e.jsx(o,{}),e.jsxs(Le,{horizontal:!0,gap:2,style:{marginTop:"150px"},children:[e.jsx(h,{"auto-seed":"a3f1c9e2","aria-label":"Ola Nordmann",tooltip:"Ola Nordmann (deg)"}),["Kari Nordmann","Per Hansen","Anne Olsen","Lars Berg","Ingrid Dahl"].map(n=>e.jsx(h,{"aria-label":n,tooltip:n},n))]})]})]},s={args:{...r,links:[{label:"Hjelp",url:"#",position:"main"},{icon:"login",label:"Logg inn",url:"#",position:"main"}],slots:{postLinks:e.jsxs(He,{children:[e.jsxs(Ie,{variant:"tertiary","aria-label":"Velg språk",children:[e.jsx(De,{material:"language",size:"sm"}),"Bokmål"]}),e.jsx(Ae,{placement:"bottom-end",children:e.jsx(Be,{"data-color":"neutral",children:["Bokmål","Nynorsk","English"].map(o=>e.jsx(we,{children:e.jsx(Oe,{children:o})},o))})})]})}},decorators:[o=>e.jsx("div",{style:{marginBottom:"200px"},children:e.jsx(o,{})})]},S={args:{...r,links:[...r.links||[],{position:"profile",icon:"anchor",label:"Kystverket",url:"https://kystverket.no"},{position:"profile",icon:"settings",label:"Settings",url:"#"}],profile:{name:"Ola Nordmann"},logoutHandler:a(()=>alert("Logger ut"),"logoutHandler")},decorators:[o=>e.jsx("div",{style:{marginBottom:"300px"},children:e.jsx(o,{})})]},_e=["Saksbehandling","SaksbehandlingAnnenApplikasjon","Kystverket","MedUndertittel","Datakatalog","Fyr","Hais","Pfsa","Selvbetjening","medProfilOgMenyItems","medMenyItems","medProfil","medProfilbilde","medAvatarProvider","MedSprakvelger","medProfilLenker"];var x,P,j;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: saksbehandlingMeny,
  decorators: [Story => <div style={{
    marginBottom: '150px'
  }}>
        <ApplicationHeaderContext.Provider value={{
      applicationId: 'sak'
    }}>
          <Story />
        </ApplicationHeaderContext.Provider>
      </div>]
}`,...(j=(P=l.parameters)==null?void 0:P.docs)==null?void 0:j.source}}};var H,I,D;i.parameters={...i.parameters,docs:{...(H=i.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: saksbehandlingMeny,
  decorators: [Story => <div style={{
    marginBottom: '150px'
  }}>
        <ApplicationHeaderContext.Provider value={{
      applicationId: 'dev'
    }}>
          <Story />
        </ApplicationHeaderContext.Provider>
      </div>]
}`,...(D=(I=i.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};var A,B,w;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo
    }
  }
}`,...(w=(B=d.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var O,N,L;p.parameters={...p.parameters,docs:{...(O=p.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      title: 'Styrbord'
    }
  }
}`,...(L=(N=p.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var M,T,K;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Datakatalog'
    }
  }
}`,...(K=(T=c.parameters)==null?void 0:T.docs)==null?void 0:K.source}}};var C,E,z;g.parameters={...g.parameters,docs:{...(C=g.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Fyr'
    }
  }
}`,...(z=(E=g.parameters)==null?void 0:E.docs)==null?void 0:z.source}}};var _,F,U;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Historisk AIS'
    }
  }
}`,...(U=(F=m.parameters)==null?void 0:F.docs)==null?void 0:U.source}}};var V,R,W;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Maritim Sikring'
    }
  }
}`,...(W=(R=u.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var q,G,J;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Selvbetjening'
    }
  }
}`,...(J=(G=v.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var Q,X,Y;k.parameters={...k.parameters,docs:{...(Q=k.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    links: [{
      icon: 'anchor',
      label: 'Kystverket',
      url: 'https://kystverket.no'
    }, {
      icon: 'settings',
      label: 'Settings',
      url: '#'
    }],
    profile: {
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning'
    },
    logoutHandler: () => alert('Logger ut')
  },
  decorators: [Story => <div style={{
    marginBottom: '300px'
  }}>
        <Story />
      </div>]
}`,...(Y=(X=k.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,$,ee;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    links: [{
      icon: 'anchor',
      label: 'Kystverket',
      url: 'https://kystverket.no'
    }, {
      icon: 'settings',
      label: 'Settings',
      url: '#'
    }],
    logoutHandler: () => alert('Logger ut')
  }
}`,...(ee=($=y.parameters)==null?void 0:$.docs)==null?void 0:ee.source}}};var re,oe,ne;f.parameters={...f.parameters,docs:{...(re=f.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    profile: {
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning'
    }
  },
  decorators: [Story => <div style={{
    marginBottom: '150px'
  }}>
        <Story />
      </div>]
}`,...(ne=(oe=f.parameters)==null?void 0:oe.docs)==null?void 0:ne.source}}};var ae,te,se;b.parameters={...b.parameters,docs:{...(ae=b.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    profile: {
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning',
      image: cat
    }
  },
  decorators: [Story => <div style={{
    marginBottom: '150px'
  }}>
        <Story />
      </div>]
}`,...(se=(te=b.parameters)==null?void 0:te.docs)==null?void 0:se.source}}};var le,ie,de,pe,ce;t.parameters={...t.parameters,docs:{...(le=t.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    profile: {
      id: 'a3f1c9e2',
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning'
    }
  },
  decorators: [Story => <AvatarProvider auto="solid" auto-reserved-seed="a3f1c9e2">
        <Story />
        <Surface horizontal gap={2} style={{
      marginTop: '150px'
    }}>
          <Avatar auto-seed="a3f1c9e2" aria-label="Ola Nordmann" tooltip="Ola Nordmann (deg)" />
          {['Kari Nordmann', 'Per Hansen', 'Anne Olsen', 'Lars Berg', 'Ingrid Dahl'].map(name => <Avatar key={name} aria-label={name} tooltip={name} />)}
        </Surface>
      </AvatarProvider>]
}`,...(de=(ie=t.parameters)==null?void 0:ie.docs)==null?void 0:de.source},description:{story:"Inside an `AvatarProvider` with `auto`, the header avatar gets a generated color seeded from\n`profile.id`. With `auto-reserved-seed` set to the same id, the logged-in user keeps a color\nno one else on the page gets, and looks the same in the header as in the list below.",...(ce=(pe=t.parameters)==null?void 0:pe.docs)==null?void 0:ce.description}}};var ge,me,ue,ve,ke;s.parameters={...s.parameters,docs:{...(ge=s.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    links: [{
      label: 'Hjelp',
      url: '#',
      position: 'main'
    }, {
      icon: 'login',
      label: 'Logg inn',
      url: '#',
      position: 'main'
    }],
    slots: {
      postLinks: <DropdownTriggerContext>
          <DropdownTrigger variant="tertiary" aria-label="Velg språk">
            <Icon material="language" size="sm" />
            Bokmål
          </DropdownTrigger>
          <Dropdown placement="bottom-end">
            <DropdownList data-color="neutral">
              {['Bokmål', 'Nynorsk', 'English'].map(language => <DropdownItem key={language}>
                  <DropdownButton>{language}</DropdownButton>
                </DropdownItem>)}
            </DropdownList>
          </Dropdown>
        </DropdownTriggerContext>
    }
  },
  decorators: [Story => <div style={{
    marginBottom: '200px'
  }}>
        <Story />
      </div>]
}`,...(ue=(me=s.parameters)==null?void 0:me.docs)==null?void 0:ue.source},description:{story:'Egne handlinger i `slots` ser ut som lenkene i headeren. Språkvelgeren her er Designsystemets\n`DropdownTrigger` med `variant="tertiary"`, slik mange applikasjoner lager den.',...(ke=(ve=s.parameters)==null?void 0:ve.docs)==null?void 0:ke.description}}};var ye,fe,be;S.parameters={...S.parameters,docs:{...(ye=S.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    links: [...(defaultProps.links || []), {
      position: 'profile',
      icon: 'anchor',
      label: 'Kystverket',
      url: 'https://kystverket.no'
    }, {
      position: 'profile',
      icon: 'settings',
      label: 'Settings',
      url: '#'
    }],
    profile: {
      name: 'Ola Nordmann'
    },
    logoutHandler: () => alert('Logger ut')
  },
  decorators: [Story => <div style={{
    marginBottom: '300px'
  }}>
        <Story />
      </div>]
}`,...(be=(fe=S.parameters)==null?void 0:fe.docs)==null?void 0:be.source}}};export{c as Datakatalog,g as Fyr,m as Hais,d as Kystverket,s as MedSprakvelger,p as MedUndertittel,u as Pfsa,l as Saksbehandling,i as SaksbehandlingAnnenApplikasjon,v as Selvbetjening,_e as __namedExportsOrder,ze as default,t as medAvatarProvider,y as medMenyItems,f as medProfil,S as medProfilLenker,k as medProfilOgMenyItems,b as medProfilbilde};
