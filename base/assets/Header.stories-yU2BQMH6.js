var fe=Object.defineProperty;var n=(o,a)=>fe(o,"name",{value:a,configurable:!0});import{S as ke,bu as ye,j as r,bv as ue,bf as Se,d as be,ap as b}from"./iframe-DwzMgrHu.js";import{c as he}from"./Cat 3-BufVA38a.js";import"./preload-helper-WZGGo0DI.js";const Ae={title:"Sideoppsett/Header",component:ye,decorators:[ke],tags:["autodocs","kyv"],argTypes:{logo:{control:{type:"object"}}}},ve={logo:{product:"Saksbehandling",url:"/"},applications:[{id:"sak",name:"Saksbehandling",icon:"data_table"},{id:"is",name:"Ismelding",icon:"severe_cold"},{id:"hoer",name:"Høring",icon:"export_notes"},{id:"dev",name:"Utvikling",icon:"anchor"}],links:[{applicationId:"sak",position:"main",label:"Arbeidsliste",url:"#"},{applicationId:"sak",position:"main",label:"Alle saker",url:"#"},{applicationId:"dev",position:"main",label:"Innsendinger",url:"#"},{applicationId:"dev",position:"main",label:"Tilbakemeldinger",url:"#"},{applicationId:"hoer",position:"main",label:"Høring",url:"#"},{applicationId:"is",position:"main",label:"Ismelding",url:"#"},{position:"main",label:"Saksbehandlere",url:"#"},{position:"profile",icon:"person",label:"Min side",url:"#"}],profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning"},logoutHandler:n(()=>alert("Logger ut"),"logoutHandler")},s={args:ve,decorators:[o=>r.jsx("div",{style:{marginBottom:"150px"},children:r.jsx(ue.Provider,{value:{applicationId:"sak"},children:r.jsx(o,{})})})]},l={args:ve,decorators:[o=>r.jsx("div",{style:{marginBottom:"150px"},children:r.jsx(ue.Provider,{value:{applicationId:"dev"},children:r.jsx(o,{})})})]},e={logo:{url:"#"}},i={args:{...e,logo:{...e.logo}}},d={args:{...e,logo:{...e.logo,title:"Styrbord"}}},p={args:{...e,logo:{...e.logo,product:"Datakatalog"}}},c={args:{...e,logo:{...e.logo,product:"Fyr"}}},g={args:{...e,logo:{...e.logo,product:"Historisk AIS"}}},m={args:{...e,logo:{...e.logo,product:"Maritim Sikring"}}},u={args:{...e,logo:{...e.logo,product:"Selvbetjening"}}},v={args:{...e,links:[{icon:"anchor",label:"Kystverket",url:"https://kystverket.no"},{icon:"settings",label:"Settings",url:"#"}],profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning"},logoutHandler:n(()=>alert("Logger ut"),"logoutHandler")},decorators:[o=>r.jsx("div",{style:{marginBottom:"300px"},children:r.jsx(o,{})})]},f={args:{...e,links:[{icon:"anchor",label:"Kystverket",url:"https://kystverket.no"},{icon:"settings",label:"Settings",url:"#"}],logoutHandler:n(()=>alert("Logger ut"),"logoutHandler")}},k={args:{...e,profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning"}},decorators:[o=>r.jsx("div",{style:{marginBottom:"150px"},children:r.jsx(o,{})})]},y={args:{...e,profile:{name:"Ola Nordmann",department:"Hav- og kystforvaltning",image:he}},decorators:[o=>r.jsx("div",{style:{marginBottom:"150px"},children:r.jsx(o,{})})]},t={args:{...e,profile:{id:"a3f1c9e2",name:"Ola Nordmann",department:"Hav- og kystforvaltning"}},decorators:[o=>r.jsxs(Se,{auto:"solid","auto-reserved-seed":"a3f1c9e2",children:[r.jsx(o,{}),r.jsxs(be,{horizontal:!0,gap:2,style:{marginTop:"150px"},children:[r.jsx(b,{"auto-seed":"a3f1c9e2","aria-label":"Ola Nordmann",tooltip:"Ola Nordmann (deg)"}),["Kari Nordmann","Per Hansen","Anne Olsen","Lars Berg","Ingrid Dahl"].map(a=>r.jsx(b,{"aria-label":a,tooltip:a},a))]})]})]},S={args:{...e,links:[...e.links||[],{position:"profile",icon:"anchor",label:"Kystverket",url:"https://kystverket.no"},{position:"profile",icon:"settings",label:"Settings",url:"#"}],profile:{name:"Ola Nordmann"},logoutHandler:n(()=>alert("Logger ut"),"logoutHandler")},decorators:[o=>r.jsx("div",{style:{marginBottom:"300px"},children:r.jsx(o,{})})]},Ie=["Saksbehandling","SaksbehandlingAnnenApplikasjon","Kystverket","MedUndertittel","Datakatalog","Fyr","Hais","Pfsa","Selvbetjening","medProfilOgMenyItems","medMenyItems","medProfil","medProfilbilde","medAvatarProvider","medProfilLenker"];var h,P,x;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(x=(P=s.parameters)==null?void 0:P.docs)==null?void 0:x.source}}};var H,j,A;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(A=(j=l.parameters)==null?void 0:j.docs)==null?void 0:A.source}}};var I,O,N;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo
    }
  }
}`,...(N=(O=i.parameters)==null?void 0:O.docs)==null?void 0:N.source}}};var B,M,L;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      title: 'Styrbord'
    }
  }
}`,...(L=(M=d.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var K,D,C;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Datakatalog'
    }
  }
}`,...(C=(D=p.parameters)==null?void 0:D.docs)==null?void 0:C.source}}};var _,F,T;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Fyr'
    }
  }
}`,...(T=(F=c.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var U,w,z;g.parameters={...g.parameters,docs:{...(U=g.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Historisk AIS'
    }
  }
}`,...(z=(w=g.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};var E,R,W;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Maritim Sikring'
    }
  }
}`,...(W=(R=m.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var q,G,J;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...defaultProps,
    logo: {
      ...defaultProps.logo,
      product: 'Selvbetjening'
    }
  }
}`,...(J=(G=u.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var Q,V,X;v.parameters={...v.parameters,docs:{...(Q=v.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(X=(V=v.parameters)==null?void 0:V.docs)==null?void 0:X.source}}};var Y,Z,$;f.parameters={...f.parameters,docs:{...(Y=f.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...($=(Z=f.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var ee,re,oe;k.parameters={...k.parameters,docs:{...(ee=k.parameters)==null?void 0:ee.docs,source:{originalSource:`{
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
}`,...(oe=(re=k.parameters)==null?void 0:re.docs)==null?void 0:oe.source}}};var ae,ne,te;y.parameters={...y.parameters,docs:{...(ae=y.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(te=(ne=y.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var se,le,ie,de,pe;t.parameters={...t.parameters,docs:{...(se=t.parameters)==null?void 0:se.docs,source:{originalSource:`{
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
}`,...(ie=(le=t.parameters)==null?void 0:le.docs)==null?void 0:ie.source},description:{story:"Inside an `AvatarProvider` with `auto`, the header avatar gets a generated color seeded from\n`profile.id`. With `auto-reserved-seed` set to the same id, the logged-in user keeps a color\nno one else on the page gets, and looks the same in the header as in the list below.",...(pe=(de=t.parameters)==null?void 0:de.docs)==null?void 0:pe.description}}};var ce,ge,me;S.parameters={...S.parameters,docs:{...(ce=S.parameters)==null?void 0:ce.docs,source:{originalSource:`{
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
}`,...(me=(ge=S.parameters)==null?void 0:ge.docs)==null?void 0:me.source}}};export{p as Datakatalog,c as Fyr,g as Hais,i as Kystverket,d as MedUndertittel,m as Pfsa,s as Saksbehandling,l as SaksbehandlingAnnenApplikasjon,u as Selvbetjening,Ie as __namedExportsOrder,Ae as default,t as medAvatarProvider,f as medMenyItems,k as medProfil,S as medProfilLenker,v as medProfilOgMenyItems,y as medProfilbilde};
