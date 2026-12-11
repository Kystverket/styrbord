var T=Object.defineProperty;var n=(s,o)=>T(s,"name",{value:o,configurable:!0});import{be as l,r as c,j as t,ah as a,P as i,d as E,aG as B,aH as j}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const K={title:"Komponenter/Dialoger og popovere/SlotDialog",component:l,tags:["autodocs","beta"],parameters:{layout:"fullscreen",docs:{source:{type:"code"}}}},g=n(s=>{const[o,e]=c.useState(!1);return t.jsxs(t.Fragment,{children:[t.jsx(a,{onClick:n(()=>e(!0),"onClick"),children:"Open dialog"}),t.jsxs(l,{...s,open:o,onClose:n(()=>e(!1),"onClose"),title:"Dialog title",children:[t.jsx(i,{children:"Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks nice"}),t.jsxs(l.Buttons,{children:[t.jsx(a,{variant:"filled",onClick:n(()=>e(!1),"onClick"),children:"Confirm"}),t.jsx(a,{variant:"outline",onClick:n(()=>e(!1),"onClick"),children:"Cancel"})]})]})]})},"Default"),d=n(s=>{const o=c.useRef(null);return t.jsxs(t.Fragment,{children:[t.jsx(a,{onClick:n(()=>{var e;return(e=o.current)==null?void 0:e.showModal()},"onClick"),children:"Open dialog"}),t.jsxs(l,{...s,ref:o,title:"Dialog title",subtitle:"Subtitle",children:[t.jsx(i,{children:"Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks nice"}),t.jsx(l.Buttons,{children:t.jsx(a,{variant:"filled",onClick:n(()=>{var e;return(e=o.current)==null?void 0:e.close()},"onClick"),children:"Close"})})]})]})},"WithRef"),h=n(s=>{const[o,e]=c.useState(!1);return t.jsxs(t.Fragment,{children:[t.jsx(a,{onClick:n(()=>e(!0),"onClick"),children:"Open dialog"}),t.jsxs(l,{...s,longContent:!0,open:o,onClose:n(()=>e(!1),"onClose"),title:"Dialog title",subtitle:"Subtitle",children:[t.jsx(i,{children:"Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks nice"}),Array.from({length:30},(u,p)=>t.jsx(i,{children:"Dialog content goes here."},p)),t.jsx(a,{variant:"outline",onClick:n(()=>e(!1),"onClick"),children:"Cancel"})]})]})},"LotsOfContentWithLongContentProp"),m=n(s=>{const[o,e]=c.useState(!1);return t.jsxs(t.Fragment,{children:[t.jsx(a,{onClick:n(()=>e(!0),"onClick"),children:"Open dialog"}),t.jsxs(l,{...s,longContent:!0,open:o,onClose:n(()=>e(!1),"onClose"),title:"Dialog title",subtitle:"Subtitle",children:[t.jsx(i,{children:"Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks nice"}),Array.from({length:30},(u,p)=>t.jsx(i,{children:"Dialog content goes here."},p))]})]})},"NoButtons"),f=n(s=>{const[o,e]=c.useState(!1),[r,u]=c.useState(0),p=4,C=r===p-1,x=n(()=>{e(!1),u(0)},"closeAndReset");return t.jsxs(t.Fragment,{children:[t.jsx(a,{onClick:n(()=>e(!0),"onClick"),children:"Open dialog"}),t.jsxs(l,{...s,longContent:!0,open:o,onClose:x,title:"Multi-page dialog",subtitle:`Step ${r+1} of ${p}`,children:[t.jsxs(E,{gap:4,children:[t.jsxs(i,{children:["This is page ",r+1,"."]}),t.jsxs(i,{children:["Use ",C?'"Submit"':'"Next"'," to continue."]}),[0,2].includes(r)&&t.jsxs(t.Fragment,{children:[t.jsxs(B,{children:["Navn",t.jsx(j,{})]}),t.jsxs(B,{children:["Input 2",t.jsx(j,{})]})]})]}),t.jsxs(l.Buttons,{children:[!C&&t.jsx(a,{variant:"filled",onClick:n(()=>u(O=>O+1),"onClick"),children:"Next"}),C&&t.jsx(a,{variant:"filled",onClick:x,children:"Submit"}),r>0&&t.jsx(a,{variant:"outline",onClick:n(()=>u(O=>O-1),"onClick"),children:"Back"}),t.jsx(a,{variant:"ghost",onClick:x,children:"Cancel"})]})]})]})},"MultiplePages"),S=n(()=>{const[s,o]=c.useState(null);return t.jsxs(E,{horizontal:!0,gap:2,children:[["sm","md","lg"].map(e=>t.jsxs(a,{onClick:n(()=>o(e),"onClick"),children:["Open ",e]},e)),["sm","md","lg"].map(e=>t.jsxs(l,{"max-width":e,open:s===e,onClose:n(()=>o(null),"onClose"),title:`Dialog — ${e}`,children:[t.jsx(i,{children:"Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks nice"}),t.jsxs(l.Buttons,{children:[t.jsx(a,{variant:"filled",onClick:n(()=>o(null),"onClick"),children:"Confirm"}),t.jsx(a,{variant:"outline",onClick:n(()=>o(null),"onClick"),children:"Cancel"})]})]},e))]})},"Sizes");g.__docgenInfo={description:"",methods:[],displayName:"Default"};d.__docgenInfo={description:"",methods:[],displayName:"WithRef"};h.__docgenInfo={description:"",methods:[],displayName:"LotsOfContentWithLongContentProp"};m.__docgenInfo={description:"",methods:[],displayName:"NoButtons"};f.__docgenInfo={description:"",methods:[],displayName:"MultiplePages"};S.__docgenInfo={description:"",methods:[],displayName:"Sizes"};const q=["Default","WithRef","LotsOfContentWithLongContentProp","NoButtons","MultiplePages","Sizes"];var k,P,D;g.parameters={...g.parameters,docs:{...(k=g.parameters)==null?void 0:k.docs,source:{originalSource:`args => {
  const [isOpen, setIsOpen] = useState(false);
  return <>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <SlotDialog {...args} open={isOpen} onClose={() => setIsOpen(false)} title="Dialog title">
        <Paragraph>
          Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks
          nice
        </Paragraph>
        <SlotDialog.Buttons>
          <Button variant="filled" onClick={() => setIsOpen(false)}>
            Confirm
          </Button>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
        </SlotDialog.Buttons>
      </SlotDialog>
    </>;
}`,...(D=(P=g.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};var I,v,y;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`args => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return <>
      <Button onClick={() => dialogRef.current?.showModal()}>Open dialog</Button>
      <SlotDialog {...args} ref={dialogRef} title="Dialog title" subtitle="Subtitle">
        <Paragraph>
          Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks
          nice
        </Paragraph>
        <SlotDialog.Buttons>
          <Button variant="filled" onClick={() => dialogRef.current?.close()}>
            Close
          </Button>
        </SlotDialog.Buttons>
      </SlotDialog>
    </>;
}`,...(y=(v=d.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var b,w,z;h.parameters={...h.parameters,docs:{...(b=h.parameters)==null?void 0:b.docs,source:{originalSource:`args => {
  const [isOpen, setIsOpen] = useState(false);
  const contentParagraphCount = 30;
  return <>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <SlotDialog {...args} longContent open={isOpen} onClose={() => setIsOpen(false)} title="Dialog title" subtitle="Subtitle">
        <Paragraph>
          Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks
          nice
        </Paragraph>
        {Array.from({
        length: contentParagraphCount
      }, (_, index) => <Paragraph key={index}>Dialog content goes here.</Paragraph>)}
        <Button variant="outline" onClick={() => setIsOpen(false)}>
          Cancel
        </Button>
      </SlotDialog>
    </>;
}`,...(z=(w=h.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};var _,L,R;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`args => {
  const [isOpen, setIsOpen] = useState(false);
  const contentParagraphCount = 30;
  return <>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <SlotDialog {...args} longContent open={isOpen} onClose={() => setIsOpen(false)} title="Dialog title" subtitle="Subtitle">
        <Paragraph>
          Some random filler text that fills the entire width to test that it wraps correctly or that it at least looks
          nice
        </Paragraph>
        {Array.from({
        length: contentParagraphCount
      }, (_, index) => <Paragraph key={index}>Dialog content goes here.</Paragraph>)}
      </SlotDialog>
    </>;
}`,...(R=(L=m.parameters)==null?void 0:L.docs)==null?void 0:R.source}}};var N,A,M;f.parameters={...f.parameters,docs:{...(N=f.parameters)==null?void 0:N.docs,source:{originalSource:`args => {
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(0);
  const totalPages = 4;
  const isLastPage = page === totalPages - 1;
  const closeAndReset = () => {
    setIsOpen(false);
    setPage(0);
  };
  return <>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <SlotDialog {...args} longContent open={isOpen} onClose={closeAndReset} title="Multi-page dialog" subtitle={\`Step \${page + 1} of \${totalPages}\`}>
        <Surface gap={4}>
          <Paragraph>This is page {page + 1}.</Paragraph>
          <Paragraph>Use {isLastPage ? '"Submit"' : '"Next"'} to continue.</Paragraph>
          {[0, 2].includes(page) && <>
              <Label>
                Navn
                <Input />
              </Label>
              <Label>
                Input 2
                <Input />
              </Label>
            </>}
        </Surface>

        <SlotDialog.Buttons>
          {!isLastPage && <Button variant="filled" onClick={() => setPage(prev => prev + 1)}>
              Next
            </Button>}
          {isLastPage && <Button variant="filled" onClick={closeAndReset}>
              Submit
            </Button>}
          {page > 0 && <Button variant="outline" onClick={() => setPage(prev => prev - 1)}>
              Back
            </Button>}
          <Button variant="ghost" onClick={closeAndReset}>
            Cancel
          </Button>
        </SlotDialog.Buttons>
      </SlotDialog>
    </>;
}`,...(M=(A=f.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};var F,W,$;S.parameters={...S.parameters,docs:{...(F=S.parameters)==null?void 0:F.docs,source:{originalSource:`() => {
  const [openSize, setOpenSize] = useState<DialogSize | null>(null);
  return <Surface horizontal gap={2}>
      {(['sm', 'md', 'lg'] as DialogSize[]).map(size => <Button key={size} onClick={() => setOpenSize(size)}>
          Open {size}
        </Button>)}
      {(['sm', 'md', 'lg'] as DialogSize[]).map(size => <SlotDialog key={size} max-width={size} open={openSize === size} onClose={() => setOpenSize(null)} title={\`Dialog — \${size}\`}>
          <Paragraph>
            Some random filler text that fills the entire width to test that it wraps correctly or that it at least
            looks nice
          </Paragraph>
          <SlotDialog.Buttons>
            <Button variant="filled" onClick={() => setOpenSize(null)}>
              Confirm
            </Button>
            <Button variant="outline" onClick={() => setOpenSize(null)}>
              Cancel
            </Button>
          </SlotDialog.Buttons>
        </SlotDialog>)}
    </Surface>;
}`,...($=(W=S.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};export{g as Default,h as LotsOfContentWithLongContentProp,f as MultiplePages,m as NoButtons,S as Sizes,d as WithRef,q as __namedExportsOrder,K as default};
