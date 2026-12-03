import{bb as i,r as n,j as e,ah as s,P as g,I as U,d as f}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const{expect:R,userEvent:W,waitFor:A,within:H}=__STORYBOOK_MODULE_TEST__,L={title:"Components/Overlays/Popover",component:i,tags:["autodocs","ds"],parameters:{chromatic:{disableSnapshot:!1},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/popover/overview)"}}},argTypes:{"data-color":{control:"select",options:[void 0,"neutral","accent","danger","info","warning","success"]},"data-size":{control:"radio",options:["sm","md","lg"]},placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","left-start","left-end","right","right-start","right-end"]},variant:{control:"radio",options:[void 0,"tinted"]}},play:async t=>{const o=H(t.canvasElement).getByRole("button");await W.click(o);const a=t.canvasElement.querySelector("[popover]");await A(()=>R(a).toBeVisible())}},d=t=>{const r=n.useId(),[o,a]=n.useState(!1);return e.jsxs(f,{gap:2,align:"start",children:[e.jsx(g,{children:"This popover is kept open for testing purposes. Normally, it closes when clicking outside of it."}),e.jsx(s,{popoverTarget:r,onClick:()=>a(h=>!h),children:"My trigger!"}),e.jsx(i,{...t,id:r,open:o,children:"popover content"})]})};d.args={placement:"top","data-size":"md","data-color":void 0,variant:void 0};const p=()=>{const t=n.useId();return e.jsxs(e.Fragment,{children:[e.jsx(s,{popoverTarget:t,"data-color":"danger","aria-label":"Slett rad",children:e.jsx(U,{material:"delete",title:"Slett rad"})}),e.jsxs(i,{id:t,"data-color":"danger",children:[e.jsx(g,{children:"Er du sikker på at du vil slette raden? Handlingen kan ikke angres."}),e.jsxs("div",{style:{display:"flex",gap:"var(--ds-size-2)",marginTop:"var(--ds-size-2)"},children:[e.jsx(s,{"data-size":"sm",children:"Ja, slett den"}),e.jsx(s,{"data-size":"sm",variant:"outline",children:"Avbryt"})]})]})]})};p.parameters={customStyles:{padding:"12rem 6rem 1rem"}};const l=()=>{const t=n.useId();return e.jsxs(e.Fragment,{children:[e.jsxs(g,{children:["Vi bruker"," ",e.jsx("button",{type:"button",popoverTarget:t,"data-popover":"inline",children:"design tokens"})," ","for å sikre at vi har en konsistent design."]}),e.jsx(i,{id:t,"data-color":"neutral",children:e.jsxs(g,{children:[e.jsx("strong",{style:{display:"block"},children:"Design tokens"}),"Design tokens er en samling av variabler som definerer designet i et designsystem."]})})]})};l.parameters={customStyles:{padding:"10rem 6rem 1rem"}};const J={neutralDefault:{"data-color":"neutral"},neutralTinted:{"data-color":"neutral",variant:"tinted"},dangerDefault:{"data-color":"danger"},dangerTinted:{"data-color":"danger",variant:"tinted"},infoDefault:{"data-color":"info"},infoTinted:{"data-color":"info",variant:"tinted"},warningDefault:{"data-color":"warning"},warningTinted:{"data-color":"warning",variant:"tinted"}},c=()=>{const t=n.useId(),[r,o]=n.useState(!1);return n.useEffect(()=>o(!0),[]),e.jsx(f,{gap:30,align:"start",px:30,children:Object.entries(J).map(([a,h],V)=>e.jsxs(n.Fragment,{children:[e.jsx(s,{popoverTarget:`${t}-${a}`,children:"popover"}),e.jsx(i,{id:`${t}-${a}`,open:r,placement:V>=4?"bottom":"top",autoPlacement:!1,...h,children:a})]},a))})};c.parameters={customStyles:{padding:"5rem 1rem"}};const u=()=>{const t=n.useId(),[r,o]=n.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{popoverTarget:t,onClick:()=>o(!r),children:"My trigger"}),e.jsxs(i,{id:t,open:r,onClose:()=>o(!1),"data-color":"neutral",children:[e.jsx(g,{children:"Er du sikker på at du vil slette?"}),e.jsx(s,{"data-color":"danger",onClick:()=>o(!1),"data-size":"sm",style:{marginTop:"var(--ds-size-2)"},children:"Slett"})]})]})};u.parameters={customStyles:{padding:"8rem 6rem 1rem"}};const m=()=>{const t=n.useId(),[r,o]=n.useState(!1);return n.useEffect(()=>o(!0),[]),e.jsx(f,{gap:30,align:"start",px:30,children:["sm","md","lg"].map(a=>e.jsxs(n.Fragment,{children:[e.jsx(s,{popoverTarget:`${t}-${a}`,children:"popover"}),e.jsx(i,{id:`${t}-${a}`,open:r,placement:"top",autoPlacement:!1,"data-size":a,children:a})]},a))})},v=()=>{const[t,r]=n.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{popovertarget:"my-popover",onClick:()=>r(!t),children:"My trigger"}),e.jsxs(i,{id:"my-popover",open:t,onClose:()=>r(!1),"data-color":"neutral",children:[e.jsx(g,{children:"Er du sikker på at du vil slette?"}),e.jsx(s,{"data-color":"danger",onClick:()=>r(!1),"data-size":"sm",style:{marginTop:"var(--ds-size-2)"},children:"Slett"})]})]})};d.__docgenInfo={description:"",methods:[],displayName:"Preview"};p.__docgenInfo={description:"",methods:[],displayName:"Interactive"};l.__docgenInfo={description:"",methods:[],displayName:"DottedUnderline"};c.__docgenInfo={description:"",methods:[],displayName:"Variants"};u.__docgenInfo={description:"",methods:[],displayName:"Controlled"};m.__docgenInfo={description:"",methods:[],displayName:"Sizes"};v.__docgenInfo={description:"",methods:[],displayName:"WithoutContext"};const Y=["Preview","Interactive","DottedUnderline","Variants","Controlled","Sizes","WithoutContext"];var x,y,k;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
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
}`,...(k=(y=d.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};var S,j,P;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`() => {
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
}`,...(P=(j=p.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};var b,T,O;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`() => {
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
}`,...(O=(T=l.parameters)==null?void 0:T.docs)==null?void 0:O.source}}};var z,I,B;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`() => {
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
}`,...(B=(I=c.parameters)==null?void 0:I.docs)==null?void 0:B.source}}};var _,C,E;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`() => {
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
}`,...(E=(C=u.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var $,w,D;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`() => {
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
}`,...(D=(w=m.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};var F,M,N;v.parameters={...v.parameters,docs:{...(F=v.parameters)==null?void 0:F.docs,source:{originalSource:`() => {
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
}`,...(N=(M=v.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};export{u as Controlled,l as DottedUnderline,p as Interactive,d as Preview,m as Sizes,c as Variants,v as WithoutContext,Y as __namedExportsOrder,L as default};
