var R=Object.defineProperty;var r=(t,n)=>R(t,"name",{value:n,configurable:!0});import{bd as d,r as a,j as e,ai as i,P as m,I as W,d as x}from"./iframe-DnMB3yc0.js";import"./preload-helper-WZGGo0DI.js";const{expect:A,userEvent:H,waitFor:J,within:K}=__STORYBOOK_MODULE_TEST__,Q={title:"Komponenter/Dialoger og popovere/Popover",component:d,tags:["autodocs","ds"],parameters:{chromatic:{disableSnapshot:!1},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/popover/overview)"}}},argTypes:{"data-color":{control:"select",options:[void 0,"neutral","accent","danger","info","warning","success"]},"data-size":{control:"radio",options:["sm","md","lg"]},placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","left-start","left-end","right","right-start","right-end"]},variant:{control:"radio",options:[void 0,"tinted"]}},play:r(async t=>{const s=K(t.canvasElement).getByRole("button");await H.click(s);const o=t.canvasElement.querySelector("[popover]");await J(()=>A(o).toBeVisible())},"play")},p=r(t=>{const n=a.useId(),[s,o]=a.useState(!1);return e.jsxs(x,{gap:2,align:"start",children:[e.jsx(m,{children:"This popover is kept open for testing purposes. Normally, it closes when clicking outside of it."}),e.jsx(i,{popoverTarget:n,onClick:r(()=>o(f=>!f),"onClick"),children:"My trigger!"}),e.jsx(d,{...t,id:n,open:s,children:"popover content"})]})},"Preview");p.args={placement:"top","data-size":"md","data-color":void 0,variant:void 0};const l=r(()=>{const t=a.useId();return e.jsxs(e.Fragment,{children:[e.jsx(i,{popoverTarget:t,"data-color":"danger","aria-label":"Slett rad",children:e.jsx(W,{material:"delete",title:"Slett rad"})}),e.jsxs(d,{id:t,"data-color":"danger",children:[e.jsx(m,{children:"Er du sikker på at du vil slette raden? Handlingen kan ikke angres."}),e.jsxs("div",{style:{display:"flex",gap:"var(--ds-size-2)",marginTop:"var(--ds-size-2)"},children:[e.jsx(i,{"data-size":"sm",children:"Ja, slett den"}),e.jsx(i,{"data-size":"sm",variant:"outline",children:"Avbryt"})]})]})]})},"Interactive");l.parameters={customStyles:{padding:"12rem 6rem 1rem"}};const c=r(()=>{const t=a.useId();return e.jsxs(e.Fragment,{children:[e.jsxs(m,{children:["Vi bruker"," ",e.jsx("button",{type:"button",popoverTarget:t,"data-popover":"inline",children:"design tokens"})," ","for å sikre at vi har en konsistent design."]}),e.jsx(d,{id:t,"data-color":"neutral",children:e.jsxs(m,{children:[e.jsx("strong",{style:{display:"block"},children:"Design tokens"}),"Design tokens er en samling av variabler som definerer designet i et designsystem."]})})]})},"DottedUnderline");c.parameters={customStyles:{padding:"10rem 6rem 1rem"}};const q={standard:{},neutralDefault:{"data-color":"neutral"},neutralTinted:{"data-color":"neutral",variant:"tinted"},dangerDefault:{"data-color":"danger"},dangerTinted:{"data-color":"danger",variant:"tinted"},infoDefault:{"data-color":"info"},infoTinted:{"data-color":"info",variant:"tinted"},warningDefault:{"data-color":"warning"},warningTinted:{"data-color":"warning",variant:"tinted"}},u=r(()=>{const t=a.useId(),[n,s]=a.useState(!1);return a.useEffect(()=>s(!0),[]),e.jsx(x,{gap:30,align:"start",px:30,children:Object.entries(q).map(([o,f],U)=>e.jsxs(a.Fragment,{children:[e.jsx(i,{popoverTarget:`${t}-${o}`,children:"popover"}),e.jsx(d,{id:`${t}-${o}`,open:n,placement:U>=4?"bottom":"top",autoPlacement:!1,...f,children:o})]},o))})},"Variants");u.parameters={customStyles:{padding:"5rem 1rem"}};const g=r(()=>{const t=a.useId(),[n,s]=a.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{popoverTarget:t,onClick:r(()=>s(!n),"onClick"),children:"My trigger"}),e.jsxs(d,{id:t,open:n,onClose:r(()=>s(!1),"onClose"),"data-color":"neutral",children:[e.jsx(m,{children:"Er du sikker på at du vil slette?"}),e.jsx(i,{"data-color":"danger",onClick:r(()=>s(!1),"onClick"),"data-size":"sm",style:{marginTop:"var(--ds-size-2)"},children:"Slett"})]})]})},"Controlled");g.parameters={customStyles:{padding:"8rem 6rem 1rem"}};const v=r(()=>{const t=a.useId(),[n,s]=a.useState(!1);return a.useEffect(()=>s(!0),[]),e.jsx(x,{gap:30,align:"start",px:30,children:["sm","md","lg"].map(o=>e.jsxs(a.Fragment,{children:[e.jsx(i,{popoverTarget:`${t}-${o}`,children:"popover"}),e.jsx(d,{id:`${t}-${o}`,open:n,placement:"top",autoPlacement:!1,"data-size":o,children:o})]},o))})},"Sizes"),h=r(()=>{const[t,n]=a.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(i,{popovertarget:"my-popover",onClick:r(()=>n(!t),"onClick"),children:"My trigger"}),e.jsxs(d,{id:"my-popover",open:t,onClose:r(()=>n(!1),"onClose"),"data-color":"neutral",children:[e.jsx(m,{children:"Er du sikker på at du vil slette?"}),e.jsx(i,{"data-color":"danger",onClick:r(()=>n(!1),"onClick"),"data-size":"sm",style:{marginTop:"var(--ds-size-2)"},children:"Slett"})]})]})},"WithoutContext");p.__docgenInfo={description:"",methods:[],displayName:"Preview"};l.__docgenInfo={description:"",methods:[],displayName:"Interactive"};c.__docgenInfo={description:"",methods:[],displayName:"DottedUnderline"};u.__docgenInfo={description:"",methods:[],displayName:"Variants"};g.__docgenInfo={description:"",methods:[],displayName:"Controlled"};v.__docgenInfo={description:"",methods:[],displayName:"Sizes"};h.__docgenInfo={description:"",methods:[],displayName:"WithoutContext"};const X=["Preview","Interactive","DottedUnderline","Variants","Controlled","Sizes","WithoutContext"];var k,y,S;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`args => {
  const id = useId();
  const [open, setOpen] = useState(false);
  return <Surface gap={2} align="start">
      <Paragraph>
        This popover is kept open for testing purposes. Normally, it closes when clicking outside of it.
      </Paragraph>
      <Button popoverTarget={id} onClick={() => setOpen(prev => !prev)}>
        My trigger!
      </Button>
      <Popover {...args} id={id} open={open}>
        popover content
      </Popover>
    </Surface>;
}`,...(S=(y=p.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var j,P,T;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`() => {
  const id = useId();
  return <>
      <Button popoverTarget={id} data-color="danger" aria-label="Slett rad">
        <Icon material="delete" title="Slett rad" />
      </Button>
      <Popover id={id} data-color="danger">
        <Paragraph>Er du sikker på at du vil slette raden? Handlingen kan ikke angres.</Paragraph>
        <div style={{
        display: 'flex',
        gap: 'var(--ds-size-2)',
        marginTop: 'var(--ds-size-2)'
      }}>
          <Button data-size="sm">Ja, slett den</Button>
          <Button data-size="sm" variant="outline">
            Avbryt
          </Button>
        </div>
      </Popover>
    </>;
}`,...(T=(P=l.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};var b,O,z;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`() => {
  const id = useId();
  return <>
      <Paragraph>
        Vi bruker{' '}
        <button type="button" popoverTarget={id} data-popover="inline">
          design tokens
        </button>{' '}
        for å sikre at vi har en konsistent design.
      </Paragraph>
      <Popover id={id} data-color="neutral">
        <Paragraph>
          <strong style={{
          display: 'block'
        }}>
            Design tokens
          </strong>
          Design tokens er en samling av variabler som definerer designet i et designsystem.
        </Paragraph>
      </Popover>
    </>;
}`,...(z=(O=c.parameters)==null?void 0:O.docs)==null?void 0:z.source}}};var I,B,_;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`() => {
  const id = useId();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(true), []);
  return <Surface gap={30} align="start" px={30}>
      {Object.entries(VariantsMap).map(([key, props], index) => <Fragment key={key}>
          <Button popoverTarget={\`\${id}-\${key}\`}>popover</Button>
          <Popover id={\`\${id}-\${key}\`} open={open} placement={index >= 4 ? 'bottom' : 'top'} autoPlacement={false} {...props}>
            {key}
          </Popover>
        </Fragment>)}
    </Surface>;
}`,...(_=(B=u.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};var E,C,$;g.parameters={...g.parameters,docs:{...(E=g.parameters)==null?void 0:E.docs,source:{originalSource:`() => {
  const id = useId();
  const [open, setOpen] = useState(false);
  return <>
      <Button popoverTarget={id} onClick={() => setOpen(!open)}>
        My trigger
      </Button>
      <Popover id={id} open={open} onClose={() => setOpen(false)} data-color="neutral">
        <Paragraph>Er du sikker på at du vil slette?</Paragraph>
        <Button data-color="danger" onClick={() => setOpen(false)} data-size="sm" style={{
        marginTop: 'var(--ds-size-2)'
      }}>
          Slett
        </Button>
      </Popover>
    </>;
}`,...($=(C=g.parameters)==null?void 0:C.docs)==null?void 0:$.source}}};var w,D,F;v.parameters={...v.parameters,docs:{...(w=v.parameters)==null?void 0:w.docs,source:{originalSource:`() => {
  const id = useId();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(true), []);
  return <Surface gap={30} align="start" px={30}>
      {(['sm', 'md', 'lg'] as const).map(size => <Fragment key={size}>
          <Button popoverTarget={\`\${id}-\${size}\`}>popover</Button>
          <Popover id={\`\${id}-\${size}\`} open={open} placement="top" autoPlacement={false} data-size={size}>
            {size}
          </Popover>
        </Fragment>)}
    </Surface>;
}`,...(F=(D=v.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var M,N,V;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState(false);
  return <>
      <Button popovertarget="my-popover" onClick={() => setOpen(!open)}>
        My trigger
      </Button>
      <Popover id="my-popover" open={open} onClose={() => setOpen(false)} data-color="neutral">
        <Paragraph>Er du sikker på at du vil slette?</Paragraph>
        <Button data-color="danger" onClick={() => setOpen(false)} data-size="sm" style={{
        marginTop: 'var(--ds-size-2)'
      }}>
          Slett
        </Button>
      </Popover>
    </>;
}`,...(V=(N=h.parameters)==null?void 0:N.docs)==null?void 0:V.source}}};export{g as Controlled,c as DottedUnderline,l as Interactive,p as Preview,v as Sizes,u as Variants,h as WithoutContext,X as __namedExportsOrder,Q as default};
