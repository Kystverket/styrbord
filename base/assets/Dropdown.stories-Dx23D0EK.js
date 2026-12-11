var S=Object.defineProperty;var t=(r,e)=>S(r,"name",{value:e,configurable:!0});import{b as E,aU as n,r as i,j as o,ah as m,I as u}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const{expect:T,userEvent:O,waitFor:F,within:H}=__STORYBOOK_MODULE_TEST__,w=[...E],N={title:"Komponenter/Dialoger og popovere/Dropdown",component:n,tags:["autodocs","ds"],parameters:{layout:"fullscreen",customStyles:{display:"grid",alignItems:"start",justifyItems:"center",story:{boxSizing:"border-box",width:"100cqw",height:"100cqh",maxWidth:"800px",maxHeight:"800px"}},chromatic:{disableSnapshot:!1},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/dropdown/overview)"}}},argTypes:{"data-color":{control:"select",options:[...w]}},play:t(async r=>{const e=H(r.canvasElement).getByRole("button");await O.click(e);const s=r.canvasElement.querySelector("[popover]");await F(()=>T(s).toBeVisible())},"play")},d=t(r=>{const e=i.useId();return o.jsxs(o.Fragment,{children:[o.jsx(m,{popoverTarget:e,"data-color":r["data-color"],children:"Dropdown"}),o.jsxs(n,{...r,id:e,children:[o.jsx(n.Heading,{children:"First heading"}),o.jsxs(n.List,{children:[o.jsx(n.Item,{children:o.jsx(n.Button,{children:"Button 1.1"})}),o.jsx(n.Item,{children:o.jsx(n.Button,{children:"Button 1.2"})})]}),o.jsx(n.Heading,{children:"Second heading"}),o.jsxs(n.List,{children:[o.jsx(n.Item,{children:o.jsx(n.Button,{children:"Button 2.1"})}),o.jsx(n.Item,{children:o.jsx(n.Button,{children:"Button 2.2"})})]})]})]})},"Preview");d.args={placement:"bottom-end"};const p=t(r=>{const e=i.useId();return o.jsxs(o.Fragment,{children:[o.jsx(m,{popoverTarget:e,children:"Dropdown"}),o.jsx(n,{...r,id:e,children:o.jsxs(n.List,{children:[o.jsx(n.Item,{children:o.jsx(n.Button,{asChild:!0,children:o.jsxs("a",{href:"https://github.com/digdir/designsystemet",target:"_blank",rel:"noreferrer",children:[o.jsx(u,{material:"link","aria-hidden":!0}),"Github"]})})}),o.jsx(n.Item,{children:o.jsx(n.Button,{asChild:!0,children:o.jsxs("a",{href:"https://designsystemet.no",target:"_blank",rel:"noreferrer",children:[o.jsx(u,{material:"link","aria-hidden":!0}),"Designsystemet.no"]})})})]})})]})},"Icons"),l=t(()=>{const r=i.useId(),[e,s]=i.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsxs(m,{popoverTarget:r,onClick:t(()=>s(!e),"onClick"),children:["Dropdown",e?o.jsx(u,{material:"keyboard_arrow_down","aria-hidden":!0}):o.jsx(u,{material:"keyboard_arrow_up","aria-hidden":!0})]}),o.jsx(n,{id:r,open:e,onClose:t(()=>s(!1),"onClose"),children:o.jsxs(n.List,{children:[o.jsx(n.Item,{children:o.jsx(n.Button,{onClick:t(()=>s(!1),"onClick"),children:"Trykk på meg lukker"})}),o.jsx(n.Item,{children:o.jsx(n.Button,{onClick:t(()=>s(!1),"onClick"),children:"Eg lukker også"})})]})})]})},"Controlled"),a=t(()=>{const r=i.useId();return o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 15rem)",gap:"1rem 2rem",gridAutoRows:"13rem"},children:w.map(e=>o.jsxs(i.Fragment,{children:[o.jsx(m,{popoverTarget:`${r}-${e}`,"data-color":e,children:e}),o.jsx(n,{id:`${r}-${e}`,"data-color":e,placement:"bottom-start",open:!0,children:o.jsxs(n.List,{"data-color":"neutral",children:[o.jsx(n.Item,{children:o.jsx(n.Button,{children:"Val 1"})}),o.jsx(n.Item,{children:o.jsx(n.Button,{children:"Val 2"})})]})})]},e))})},"Colors");a.play=async r=>{const e=r.canvasElement.querySelectorAll("[popover]");await T(e).toHaveLength(w.length)};const c=t(()=>o.jsxs(o.Fragment,{children:[o.jsx(m,{popovertarget:"dropdown",children:"Dropdown"}),o.jsx(n,{id:"dropdown",children:o.jsx(n.List,{children:o.jsx(n.Item,{children:o.jsx(n.Button,{children:"Item"})})})})]}),"WithoutTrigger");d.__docgenInfo={description:"",methods:[],displayName:"Preview"};p.__docgenInfo={description:"",methods:[],displayName:"Icons"};l.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[{name:"play",docblock:null,modifiers:["static"],params:[{name:"ctx",optional:!1,type:null}],returns:null}],displayName:"Colors"};c.__docgenInfo={description:"",methods:[],displayName:"WithoutTrigger"};const q=["Preview","Icons","Controlled","Colors","WithoutTrigger"];var h,g,D;d.parameters={...d.parameters,docs:{...(h=d.parameters)==null?void 0:h.docs,source:{originalSource:`args => {
  const id = useId();
  return <>
      <Button popoverTarget={id} data-color={args['data-color']}>
        Dropdown
      </Button>
      <Dropdown {...args} id={id}>
        <Dropdown.Heading>First heading</Dropdown.Heading>
        <Dropdown.List>
          <Dropdown.Item>
            <Dropdown.Button>Button 1.1</Dropdown.Button>
          </Dropdown.Item>
          <Dropdown.Item>
            <Dropdown.Button>Button 1.2</Dropdown.Button>
          </Dropdown.Item>
        </Dropdown.List>
        <Dropdown.Heading>Second heading</Dropdown.Heading>
        <Dropdown.List>
          <Dropdown.Item>
            <Dropdown.Button>Button 2.1</Dropdown.Button>
          </Dropdown.Item>
          <Dropdown.Item>
            <Dropdown.Button>Button 2.2</Dropdown.Button>
          </Dropdown.Item>
        </Dropdown.List>
      </Dropdown>
    </>;
}`,...(D=(g=d.parameters)==null?void 0:g.docs)==null?void 0:D.source}}};var x,I,j;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
  const id = useId();
  return <>
      <Button popoverTarget={id}>Dropdown</Button>
      <Dropdown {...args} id={id}>
        <Dropdown.List>
          <Dropdown.Item>
            <Dropdown.Button asChild>
              <a href="https://github.com/digdir/designsystemet" target="_blank" rel="noreferrer">
                <Icon material="link" aria-hidden />
                Github
              </a>
            </Dropdown.Button>
          </Dropdown.Item>
          <Dropdown.Item>
            <Dropdown.Button asChild>
              <a href="https://designsystemet.no" target="_blank" rel="noreferrer">
                <Icon material="link" aria-hidden />
                Designsystemet.no
              </a>
            </Dropdown.Button>
          </Dropdown.Item>
        </Dropdown.List>
      </Dropdown>
    </>;
}`,...(j=(I=p.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var B,y,k;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`() => {
  const id = useId();
  const [open, setOpen] = useState(false);
  return <>
      <Button popoverTarget={id} onClick={() => setOpen(!open)}>
        Dropdown
        {open ? <Icon material="keyboard_arrow_down" aria-hidden /> : <Icon material="keyboard_arrow_up" aria-hidden />}
      </Button>
      <Dropdown id={id} open={open} onClose={() => setOpen(false)}>
        <Dropdown.List>
          <Dropdown.Item>
            <Dropdown.Button onClick={() => setOpen(false)}>Trykk på meg lukker</Dropdown.Button>
          </Dropdown.Item>
          <Dropdown.Item>
            <Dropdown.Button onClick={() => setOpen(false)}>Eg lukker også</Dropdown.Button>
          </Dropdown.Item>
        </Dropdown.List>
      </Dropdown>
    </>;
}`,...(k=(y=l.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};var _,f,b;a.parameters={...a.parameters,docs:{...(_=a.parameters)==null?void 0:_.docs,source:{originalSource:`() => {
  const id = useId();
  return <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 15rem)',
    gap: '1rem 2rem',
    // Room below each trigger for the open dropdown, which is positioned absolutely
    gridAutoRows: '13rem'
  }}>
      {colorVariants.map(color => <Fragment key={color}>
          <Button popoverTarget={\`\${id}-\${color}\`} data-color={color}>
            {color}
          </Button>
          <Dropdown id={\`\${id}-\${color}\`} data-color={color} placement="bottom-start" open>
            <Dropdown.List data-color="neutral">
              <Dropdown.Item>
                <Dropdown.Button>Val 1</Dropdown.Button>
              </Dropdown.Item>
              <Dropdown.Item>
                <Dropdown.Button>Val 2</Dropdown.Button>
              </Dropdown.Item>
            </Dropdown.List>
          </Dropdown>
        </Fragment>)}
    </div>;
}`,...(b=(f=a.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var v,C,L;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`() => {
  return <>
      <Button popovertarget="dropdown">Dropdown</Button>
      <Dropdown id="dropdown">
        <Dropdown.List>
          <Dropdown.Item>
            <Dropdown.Button>Item</Dropdown.Button>
          </Dropdown.Item>
        </Dropdown.List>
      </Dropdown>
    </>;
}`,...(L=(C=c.parameters)==null?void 0:C.docs)==null?void 0:L.source}}};export{a as Colors,l as Controlled,p as Icons,d as Preview,c as WithoutTrigger,q as __namedExportsOrder,N as default};
