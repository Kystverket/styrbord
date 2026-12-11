var _=Object.defineProperty;var s=(E,H)=>_(E,"name",{value:H,configurable:!0});import{b4 as n,j as e,P as o,ah as b,H as l}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const F={title:"Komponenter/Tilbakemelding/Skeleton",component:n,tags:["autodocs","ds"],parameters:{a11y:{config:{rules:[{id:"empty-heading",selector:":has(.ds-skeleton)"}]}},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/skeleton/overview)"}}}},d={args:{width:200,height:100}},t=s(()=>e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"circle",width:"50px",height:"50px"}),e.jsx(n,{variant:"rectangle",width:"100px",height:"50px"}),e.jsx(o,{children:e.jsx(n,{variant:"text",width:"10"})})]}),"Components");t.parameters={customStyles:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"20px"}};const a=s(()=>e.jsxs(e.Fragment,{children:[e.jsx(n,{height:"150px"}),e.jsxs("div",{style:{display:"flex",gap:"10px",alignItems:"center",padding:"5px 0 5px 0"},children:[e.jsx(n,{variant:"circle",width:"30px",height:"30px"}),e.jsx(l,{children:e.jsx(n,{variant:"text",children:"En medium tittel"})})]}),e.jsx(n,{variant:"text",width:"140"})]}),"UsageExample");a.parameters={customStyles:{maxWidth:400}};const i=s(()=>e.jsxs(n,{variant:"rectangle",children:[e.jsx(o,{children:"Her er en tekst som blir sendt inn som barn av en Skeleton."}),e.jsx(o,{children:"Se hvordan Skeleton da dekker den samlede bredden og høyden til barna."}),e.jsx(b,{children:"Knapp"})]}),"Children"),r=s(()=>e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx(l,{children:"En tittel"}),e.jsx(o,{"data-size":"sm",children:"Her er en paragraf som går over flere linjer"})]}),e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx(l,{children:e.jsx(n,{variant:"text",children:"En tittel"})}),e.jsx(o,{"data-size":"sm",children:e.jsx(n,{variant:"text",width:40})})]})]}),"Text");r.parameters={customStyles:{display:"flex",gap:"20px",maxWidth:300}};t.__docgenInfo={description:"",methods:[],displayName:"Components"};a.__docgenInfo={description:"",methods:[],displayName:"UsageExample"};i.__docgenInfo={description:"",methods:[],displayName:"Children"};r.__docgenInfo={description:"",methods:[],displayName:"Text"};const N=["Preview","Components","UsageExample","Children","Text"];var p,c,x;d.parameters={...d.parameters,docs:{...(p=d.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    width: 200,
    height: 100
  }
}`,...(x=(c=d.parameters)==null?void 0:c.docs)==null?void 0:x.source}}};var h,m,g;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`() => {
  return <>
      <Skeleton variant="circle" width="50px" height="50px" />
      <Skeleton variant="rectangle" width="100px" height="50px" />
      <Paragraph>
        <Skeleton variant="text" width="10" />
      </Paragraph>
    </>;
}`,...(g=(m=t.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var v,u,j;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`() => {
  return <>
      <Skeleton height="150px" />
      <div style={{
      display: 'flex',
      gap: '10px',
      alignItems: 'center',
      padding: '5px 0 5px 0'
    }}>
        <Skeleton variant="circle" width="30px" height="30px" />
        <Heading>
          <Skeleton variant="text">En medium tittel</Skeleton>
        </Heading>
      </div>
      <Skeleton variant="text" width="140" />
    </>;
}`,...(j=(u=a.parameters)==null?void 0:u.docs)==null?void 0:j.source}}};var k,S,y;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`() => {
  return <Skeleton variant="rectangle">
      <Paragraph>Her er en tekst som blir sendt inn som barn av en Skeleton.</Paragraph>
      <Paragraph>Se hvordan Skeleton da dekker den samlede bredden og høyden til barna.</Paragraph>
      <Button>Knapp</Button>
    </Skeleton>;
}`,...(y=(S=i.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var f,w,P;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`() => <>
    <div style={{
    flex: '1 1 200px'
  }}>
      <Heading>En tittel</Heading>
      <Paragraph data-size="sm">Her er en paragraf som går over flere linjer</Paragraph>
    </div>
    <div style={{
    flex: '1 1 200px'
  }}>
      <Heading>
        <Skeleton variant="text">En tittel</Skeleton>
      </Heading>
      <Paragraph data-size="sm">
        <Skeleton variant="text" width={40} />
      </Paragraph>
    </div>
  </>`,...(P=(w=r.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};export{i as Children,t as Components,d as Preview,r as Text,a as UsageExample,N as __namedExportsOrder,F as default};
