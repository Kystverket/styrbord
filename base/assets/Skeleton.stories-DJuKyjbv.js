import{b4 as n,j as e,P as i,ah as P,H as d}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const _={title:"Components/Feedback/Skeleton",component:n,tags:["autodocs","ds"],parameters:{a11y:{config:{rules:[{id:"empty-heading",selector:":has(.ds-skeleton)"}]}},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/skeleton/overview)"}}}},o={args:{width:200,height:100}},t=()=>e.jsxs(e.Fragment,{children:[e.jsx(n,{variant:"circle",width:"50px",height:"50px"}),e.jsx(n,{variant:"rectangle",width:"100px",height:"50px"}),e.jsx(i,{children:e.jsx(n,{variant:"text",width:"10"})})]});t.parameters={customStyles:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"20px"}};const a=()=>e.jsxs(e.Fragment,{children:[e.jsx(n,{height:"150px"}),e.jsxs("div",{style:{display:"flex",gap:"10px",alignItems:"center",padding:"5px 0 5px 0"},children:[e.jsx(n,{variant:"circle",width:"30px",height:"30px"}),e.jsx(d,{children:e.jsx(n,{variant:"text",children:"En medium tittel"})})]}),e.jsx(n,{variant:"text",width:"140"})]});a.parameters={customStyles:{maxWidth:400}};const s=()=>e.jsxs(n,{variant:"rectangle",children:[e.jsx(i,{children:"Her er en tekst som blir sendt inn som barn av en Skeleton."}),e.jsx(i,{children:"Se hvordan Skeleton da dekker den samlede bredden og høyden til barna."}),e.jsx(P,{children:"Knapp"})]}),r=()=>e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx(d,{children:"En tittel"}),e.jsx(i,{"data-size":"sm",children:"Her er en paragraf som går over flere linjer"})]}),e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx(d,{children:e.jsx(n,{variant:"text",children:"En tittel"})}),e.jsx(i,{"data-size":"sm",children:e.jsx(n,{variant:"text",width:40})})]})]});r.parameters={customStyles:{display:"flex",gap:"20px",maxWidth:300}};t.__docgenInfo={description:"",methods:[],displayName:"Components"};a.__docgenInfo={description:"",methods:[],displayName:"UsageExample"};s.__docgenInfo={description:"",methods:[],displayName:"Children"};r.__docgenInfo={description:"",methods:[],displayName:"Text"};const b=["Preview","Components","UsageExample","Children","Text"];var l,p,c;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    width: 200,
    height: 100
  }
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var x,h,m;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`() => {
  return <>
      <Skeleton variant="circle" width="50px" height="50px" />
      <Skeleton variant="rectangle" width="100px" height="50px" />
      <Paragraph>
        <Skeleton variant="text" width="10" />
      </Paragraph>
    </>;
}`,...(m=(h=t.parameters)==null?void 0:h.docs)==null?void 0:m.source}}};var g,v,u;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`() => {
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
}`,...(u=(v=a.parameters)==null?void 0:v.docs)==null?void 0:u.source}}};var j,k,S;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`() => {
  return <Skeleton variant="rectangle">
      <Paragraph>Her er en tekst som blir sendt inn som barn av en Skeleton.</Paragraph>
      <Paragraph>Se hvordan Skeleton da dekker den samlede bredden og høyden til barna.</Paragraph>
      <Button>Knapp</Button>
    </Skeleton>;
}`,...(S=(k=s.parameters)==null?void 0:k.docs)==null?void 0:S.source}}};var y,f,w;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`() => <>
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
  </>`,...(w=(f=r.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};export{s as Children,t as Components,o as Preview,r as Text,a as UsageExample,b as __namedExportsOrder,_ as default};
