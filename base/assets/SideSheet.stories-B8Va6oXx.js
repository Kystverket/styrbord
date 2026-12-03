import{bc as t,r as o,j as e,P as r,ah as d,b1 as Te,I as _e,b2 as c,bd as we}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const He={title:"Components/Overlays/SideSheet",component:t,tags:["autodocs","beta"],parameters:{layout:"fullscreen",docs:{source:{type:"code"},description:{component:'NB: Anbefales å åpne stories direkte, da det kan bli scroll issues ellers\n\n### Context under panseret\n\nSideSheet består av to uavhengige context-systemer - ingen av dem krever at du bruker context direkte, begge virker bare ut fra hvor du plasserer komponenten i treet:\n\n- **`<SideSheet.Layout>`** pakker inn hovedinnholdet på siden *og* `<SideSheet>` som flex-søsken (se `PageContent` under). Kun nødvendig ved `pinnable` eller `defaultPinned` - det er det som lar det pinnede panelet dytte hovedinnholdet til side via native `position: sticky` + `flex-shrink: 0`. Rene overlay-paneler (uten pinning) trenger den ikke. Glemmer du den, varsler en console-warning.\n- **`<SideSheet.Buttons>`** kan rendres hvor som helst inni en `<SideSheet>`s `children` - f.eks. betinget per "side" (se *Tilbakeknapp*-storyen). Innholdet havner alltid i panelets faste footer, uansett hvor i JSX-en det er deklarert, så footer-knapper kan ligge rett ved innholdet de virker på.'}}},decorators:[a=>e.jsx("div",{style:{height:"40rem"},children:e.jsx(a,{})})]};function p({onOpen:a}){return e.jsxs("div",{style:{padding:"2rem",flex:1,minWidth:0},children:[e.jsx(r,{style:{marginBottom:"1rem"},children:"This is the main page content. When the SideSheet is pinned it repositions itself to sit beside it. This text is just extra long to test the wrapping when the element is overlayed or not"}),e.jsx(d,{onClick:a,children:"Open SideSheet"})]})}const g=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"Heading",children:e.jsx(r,{children:"Side sheet content goes here."})})]})};g.args={size:"sm"};const m=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"Heading",headerAction:e.jsx(Te,{content:"Åpne i ny fane",placement:"bottom",children:e.jsx(d,{variant:"ghost",color:"neutral",size:"sm",icon:!0,"aria-label":"Åpne i ny fane",onClick:()=>window.open("https://vg.no","_blank","noopener,noreferrer"),children:e.jsx(_e,{material:"open_in_new",size:"md"})})}),children:e.jsx(r,{children:'Side sheet content with an "open in new window" action in the header.'})})]})};m.storyName="Åpne i nytt vindu";const S=a=>{const[s,n]=o.useState(!1),[l,i]=o.useState("page1");return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>{i("page1"),n(!0)}}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:l==="page2"?"Heading to Page 2":"Heading",showBackButton:l==="page2",onBack:()=>i("page1"),children:l==="page1"?e.jsxs(e.Fragment,{children:[e.jsx(r,{children:"Page 1"}),e.jsx(t.Buttons,{children:e.jsx(d,{variant:"filled",onClick:()=>i("page2"),children:"Next page"})})]}):e.jsxs(e.Fragment,{children:[e.jsx(r,{children:"Page 2. Use the back button in the header or footer to return."}),e.jsx(t.Buttons,{children:e.jsx(d,{onClick:()=>i("page1"),children:"Back"})})]})})]})};S.storyName="Tilbakeknapp";const f=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsxs(t,{...a,open:s,onClose:()=>n(!1),title:"Heading",children:[Array.from({length:20},(l,i)=>e.jsxs(r,{children:["Content row ",i+1," - scroll to see all rows."]},i)),e.jsxs(t.Buttons,{children:[e.jsx(d,{variant:"filled",onClick:()=>n(!1),children:"Lagre"}),e.jsx(d,{variant:"outline",onClick:()=>n(!1),children:"Avbryt"})]})]})]})};f.storyName="Buttons, scrollbar og dividers";const y=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsxs(t,{...a,open:s,onClose:()=>n(!1),title:"Heading",pinnable:!0,defaultPinned:!1,children:[Array.from({length:20},(l,i)=>e.jsxs(r,{children:["Content row ",i+1," - klikk pin-ikonet for å feste panelet ved siden av innholdet."]},i)),e.jsxs(t.Buttons,{children:[e.jsx(d,{variant:"filled",onClick:()=>n(!1),children:"Lagre"}),e.jsx(d,{variant:"outline",onClick:()=>n(!1),children:"Avbryt"})]})]})]})};y.storyName="Pinnbar (overlay ↔ push)";const u=a=>{const[s,n]=o.useState(!0),[l,i]=o.useState(!0);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsxs(t,{...a,open:s,onClose:()=>n(!1),title:"Justerbar bredde",pinnable:!0,pinned:l,onPinnedChange:i,children:[e.jsx(r,{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."}),e.jsx(r,{children:"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."}),e.jsxs(r,{style:{marginTop:"2rem"},children:["Dra i kanten mot innholdet for å endre bredden, eller fokuser den med Tab og bruk piltastene (hold Shift for større steg). Dobbeltklikk på kanten for å gå tilbake til ",e.jsx("code",{children:"size"}),"."]})]})]})};u.storyName="Justerbar bredde";u.args={allowResize:!0};const h=a=>{const[s,n]=o.useState(!0),[l,i]=o.useState(!0);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx("div",{style:{display:"flex",flexShrink:0},children:e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"Grenser for bredde",pinnable:!0,pinned:l,onPinnedChange:i,children:e.jsxs(r,{children:["Panelet ligger i en egen celle inne i ",e.jsx("code",{children:"SideSheet.Layout"}),", og har"," ",e.jsx("code",{children:"minWidth={400}"})," og ",e.jsx("code",{children:"maxWidth={800}"}),". Det kan dras mellom 400 og 800 px, men aldri bredere enn 80 % av layouten."]})})})]})};h.storyName="Justerbar bredde med grenser";h.args={allowResize:!0,minWidth:400,maxWidth:800};const x=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsxs(t,{...a,open:s,onClose:()=>n(!1),title:"Left panel",placement:"left",pinnable:!0,defaultPinned:!1,children:[e.jsx(r,{children:"Left panel content."}),e.jsxs(t.Buttons,{children:[e.jsx(d,{variant:"filled",onClick:()=>n(!1),children:"Lagre"}),e.jsx(d,{variant:"outline",onClick:()=>n(!1),children:"Avbryt"})]})]}),e.jsx(p,{onOpen:()=>n(!0)})]})};x.storyName="Venstre plassering";const b=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"sm (400px)",size:"sm",children:e.jsx(r,{children:"Small side sheet."})})]})};b.storyName="Størrelse: sm";const j=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"lg (800px)",size:"lg",children:e.jsx(r,{children:"Large side sheet."})})]})};j.storyName="Størrelse: lg";const P=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"50% width",size:"50%",children:e.jsx(r,{children:"Half-width side sheet."})})]})};P.storyName="Størrelse: 50%";const v=a=>{const[s,n]=o.useState(!0),[l,i]=o.useState(!0);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsxs(t,{...a,open:s,onClose:()=>n(!1),title:"Pinned with content",pinnable:!0,pinned:l,onPinnedChange:i,headerDivider:!0,footerDivider:!0,children:[Array.from({length:25},(_,T)=>e.jsxs(r,{children:["Rad ",T+1," - Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio"]},T)),e.jsxs(t.Buttons,{children:[e.jsx(d,{variant:"filled",onClick:()=>n(!1),children:"Lagre"}),e.jsx(d,{variant:"outline",onClick:()=>n(!1),children:"Avbryt"})]})]})]})};v.storyName="Pinned";const k=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"Ingen bakgrunn",backdrop:!1,children:e.jsx(r,{children:"Overlay without backdrop dimming."})})]})};k.storyName="Overlay uten bakgrunn";const O=()=>{const[a,s]=o.useState(!0),[n,l]=o.useState(!0),[i,_]=o.useState(!0),[T,Le]=o.useState(!0);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(t,{open:a,onClose:()=>s(!1),title:"Navigasjon",placement:"left",size:"sm",pinnable:!0,pinned:i,onPinnedChange:_,children:Array.from({length:12},(Be,B)=>e.jsxs(r,{children:["Navigasjonsrad ",B+1]},B))}),e.jsxs("div",{style:{flex:1,minWidth:0,padding:"2rem",overflow:"auto"},children:[e.jsx(r,{style:{marginBottom:"1rem"},children:"Midtinnhold. Begge sidepanelene kan åpnes og festes på hver sin side."}),e.jsxs("div",{style:{display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[!a&&e.jsx(d,{onClick:()=>s(!0),children:"Åpne venstre panel"}),!n&&e.jsx(d,{onClick:()=>l(!0),children:"Åpne høyre panel"})]})]}),e.jsxs(t,{open:n,onClose:()=>l(!1),title:"Detaljer",placement:"right",size:"sm",pinnable:!0,pinned:T,onPinnedChange:Le,children:[Array.from({length:12},(Be,B)=>e.jsxs(r,{children:["Detaljrad ",B+1]},B)),e.jsxs(t.Buttons,{children:[e.jsx(d,{variant:"filled",onClick:()=>l(!1),children:"Lagre"}),e.jsx(d,{variant:"outline",onClick:()=>l(!1),children:"Avbryt"})]})]})]})};O.storyName="To paneler (venstre + høyre)";const C=a=>{const[s,n]=o.useState(!1);return e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsx(t,{...a,open:s,onClose:()=>n(!1),title:"Heading",headerDivider:!1,children:e.jsx("div",{style:{marginTop:"calc(-1 * var(--ds-size-7))"},children:e.jsxs(c,{defaultValue:"info",children:[e.jsxs(c.List,{children:[e.jsx(c.Tab,{value:"info",children:"Info"}),e.jsx(c.Tab,{value:"details",children:"Detaljer"}),e.jsx(c.Tab,{value:"history",children:"Historikk"})]}),e.jsxs(c.Panel,{value:"info",children:[e.jsx(r,{children:"Her vises generell informasjon om objektet. Lorem ipsum dolor sit amet, consectetur adipiscing elit."}),e.jsx(r,{children:"Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas."})]}),e.jsxs(c.Panel,{value:"details",children:[e.jsx(r,{children:"Her vises detaljert informasjon om objektet."}),e.jsx(r,{children:"Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit neque, auctor sit amet aliquam vel."})]}),e.jsxs(c.Panel,{value:"history",children:[e.jsx(r,{children:"Endringshistorikk for objektet."}),Array.from({length:5},(l,i)=>e.jsxs(r,{children:[new Date(2025,11-i,10-i).toLocaleDateString("nb-NO")," — Endring ",i+1]},i))]})]})})})]})};C.storyName="Med Tabs";const w=64,N=56,L=a=>{const[s,n]=o.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsxs("header",{style:{height:w,display:"flex",alignItems:"center",padding:"0 1rem",background:"var(--ds-color-accent-base-default, #1e3a5f)",color:"#fff"},children:["Topbar (normal i dokumentet, ",w,"px)"]}),e.jsxs(t.Layout,{style:{height:"100%"},children:[e.jsx(p,{onOpen:()=>n(!0)}),e.jsxs(t,{pinnable:!0,...a,open:s,onClose:()=>n(!1),title:"Heading",children:[Array.from({length:100},(l,i)=>e.jsxs(r,{children:["Content row ",i+1," - scroll for å se dem alle."]},i)),e.jsx(we,{children:e.jsx(d,{children:"Click me!"})})]})]}),e.jsxs("footer",{style:{height:N,display:"flex",alignItems:"center",padding:"0 1rem",background:"var(--ds-color-neutral-surface-hover, #eee)"},children:["Footer (normal i dokumentet, ",N,"px)"]})]})};L.storyName="Med topbar og footer (sticky)";g.__docgenInfo={description:"",methods:[],displayName:"Default"};m.__docgenInfo={description:"",methods:[],displayName:"OpenInNewWindow"};S.__docgenInfo={description:"",methods:[],displayName:"WithBackButton"};f.__docgenInfo={description:"",methods:[],displayName:"WithActionsScrollbarDividers"};y.__docgenInfo={description:"",methods:[],displayName:"Pinnable"};u.__docgenInfo={description:"",methods:[],displayName:"Resizable"};h.__docgenInfo={description:"",methods:[],displayName:"ResizableInWrapper"};x.__docgenInfo={description:"",methods:[],displayName:"LeftPlacement"};b.__docgenInfo={description:"",methods:[],displayName:"SmallSize"};j.__docgenInfo={description:"",methods:[],displayName:"LargeSize"};P.__docgenInfo={description:"",methods:[],displayName:"HalfWidth"};v.__docgenInfo={description:"",methods:[],displayName:"PinnedWithContent"};k.__docgenInfo={description:"",methods:[],displayName:"NoBackdrop"};O.__docgenInfo={description:"",methods:[],displayName:"TwoSheets"};C.__docgenInfo={description:"",methods:[],displayName:"WithTabs"};L.__docgenInfo={description:"",methods:[],displayName:"WithTopbarAndFooter"};const Ae=["Default","OpenInNewWindow","WithBackButton","WithActionsScrollbarDividers","Pinnable","Resizable","ResizableInWrapper","LeftPlacement","SmallSize","LargeSize","HalfWidth","PinnedWithContent","NoBackdrop","TwoSheets","WithTabs","WithTopbarAndFooter"];var I,H,A;g.parameters={...g.parameters,docs:{...(I=g.parameters)==null?void 0:I.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading">
        <Paragraph>Side sheet content goes here.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(A=(H=g.parameters)==null?void 0:H.docs)==null?void 0:A.source}}};var W,z,D;m.parameters={...m.parameters,docs:{...(W=m.parameters)==null?void 0:W.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading" headerAction={<Tooltip content="Åpne i ny fane" placement="bottom">
            <Button variant="ghost" color="neutral" size="sm" icon aria-label="Åpne i ny fane" onClick={() => window.open('https://vg.no', '_blank', 'noopener,noreferrer')}>
              <Icon material="open_in_new" size="md" />
            </Button>
          </Tooltip>}>
        <Paragraph>Side sheet content with an "open in new window" action in the header.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(D=(z=m.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var q,R,E;S.parameters={...S.parameters,docs:{...(q=S.parameters)==null?void 0:q.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState<'page1' | 'page2'>('page1');
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => {
      setPage('page1');
      setOpen(true);
    }} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title={page === 'page2' ? 'Heading to Page 2' : 'Heading'} showBackButton={page === 'page2'} onBack={() => setPage('page1')}>
        {page === 'page1' ? <>
            <Paragraph>Page 1</Paragraph>
            <SideSheet.Buttons>
              <Button variant="filled" onClick={() => setPage('page2')}>
                Next page
              </Button>
            </SideSheet.Buttons>
          </> : <>
            <Paragraph>Page 2. Use the back button in the header or footer to return.</Paragraph>
            <SideSheet.Buttons>
              <Button onClick={() => setPage('page1')}>Back</Button>
            </SideSheet.Buttons>
          </>}
      </SideSheet>
    </SideSheet.Layout>;
}`,...(E=(R=S.parameters)==null?void 0:R.docs)==null?void 0:E.source}}};var F,G,J;f.parameters={...f.parameters,docs:{...(F=f.parameters)==null?void 0:F.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading">
        {Array.from({
        length: 20
      }, (_, i) => <Paragraph key={i}>Content row {i + 1} - scroll to see all rows.</Paragraph>)}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(J=(G=f.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var V,M,U;y.parameters={...y.parameters,docs:{...(V=y.parameters)==null?void 0:V.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading" pinnable defaultPinned={false}>
        {Array.from({
        length: 20
      }, (_, i) => <Paragraph key={i}>
            Content row {i + 1} - klikk pin-ikonet for å feste panelet ved siden av innholdet.
          </Paragraph>)}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(U=(M=y.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var K,X,Q;u.parameters={...u.parameters,docs:{...(K=u.parameters)==null?void 0:K.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(true);
  const [pinned, setPinned] = useState(true);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Justerbar bredde" pinnable pinned={pinned} onPinnedChange={setPinned}>
        <Paragraph>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur.
        </Paragraph>
        <Paragraph>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem
          aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </Paragraph>
        <Paragraph style={{
        marginTop: '2rem'
      }}>
          Dra i kanten mot innholdet for å endre bredden, eller fokuser den med Tab og bruk piltastene (hold Shift for
          større steg). Dobbeltklikk på kanten for å gå tilbake til <code>size</code>.
        </Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(Q=(X=u.parameters)==null?void 0:X.docs)==null?void 0:Q.source}}};var Y,Z,$;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(true);
  const [pinned, setPinned] = useState(true);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      {/* The app's own cell around the sheet, e.g. a slot the sheet is portalled into. It is
          exactly as wide as the sheet, so the bounds are measured on SideSheet.Layout instead. */}
      <div style={{
      display: 'flex',
      flexShrink: 0
    }}>
        <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Grenser for bredde" pinnable pinned={pinned} onPinnedChange={setPinned}>
          <Paragraph>
            Panelet ligger i en egen celle inne i <code>SideSheet.Layout</code>, og har{' '}
            <code>minWidth=&#123;400&#125;</code> og <code>maxWidth=&#123;800&#125;</code>. Det kan dras mellom 400 og
            800 px, men aldri bredere enn 80 % av layouten.
          </Paragraph>
        </SideSheet>
      </div>
    </SideSheet.Layout>;
}`,...($=(Z=h.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var ee,ne,te;x.parameters={...x.parameters,docs:{...(ee=x.parameters)==null?void 0:ee.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Left panel" placement="left" pinnable defaultPinned={false}>
        <Paragraph>Left panel content.</Paragraph>
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
      <PageContent onOpen={() => setOpen(true)} />
    </SideSheet.Layout>;
}`,...(te=(ne=x.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var ae,se,re;b.parameters={...b.parameters,docs:{...(ae=b.parameters)==null?void 0:ae.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="sm (400px)" size="sm">
        <Paragraph>Small side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(re=(se=b.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};var ie,oe,le;j.parameters={...j.parameters,docs:{...(ie=j.parameters)==null?void 0:ie.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="lg (800px)" size="lg">
        <Paragraph>Large side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(le=(oe=j.parameters)==null?void 0:oe.docs)==null?void 0:le.source}}};var de,pe,ce;P.parameters={...P.parameters,docs:{...(de=P.parameters)==null?void 0:de.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="50% width" size="50%">
        <Paragraph>Half-width side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(ce=(pe=P.parameters)==null?void 0:pe.docs)==null?void 0:ce.source}}};var ue,he,ge;v.parameters={...v.parameters,docs:{...(ue=v.parameters)==null?void 0:ue.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(true);
  const [pinned, setPinned] = useState(true);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Pinned with content" pinnable pinned={pinned} onPinnedChange={setPinned} headerDivider footerDivider>
        {Array.from({
        length: 25
      }, (_, i) => <Paragraph key={i}>
            Rad {i + 1} - Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati
            assumenda odio
          </Paragraph>)}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(ge=(he=v.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var me,Se,fe;k.parameters={...k.parameters,docs:{...(me=k.parameters)==null?void 0:me.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Ingen bakgrunn" backdrop={false}>
        <Paragraph>Overlay without backdrop dimming.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(fe=(Se=k.parameters)==null?void 0:Se.docs)==null?void 0:fe.source}}};var ye,xe,be;O.parameters={...O.parameters,docs:{...(ye=O.parameters)==null?void 0:ye.docs,source:{originalSource:`() => {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [leftPinned, setLeftPinned] = useState(true);
  const [rightPinned, setRightPinned] = useState(true);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      {/* Venstre side */}
      <SideSheet open={leftOpen} onClose={() => setLeftOpen(false)} title="Navigasjon" placement="left" size="sm" pinnable pinned={leftPinned} onPinnedChange={setLeftPinned}>
        {Array.from({
        length: 12
      }, (_, i) => <Paragraph key={i}>Navigasjonsrad {i + 1}</Paragraph>)}
      </SideSheet>

      {/* Midtinnhold */}
      <div style={{
      flex: 1,
      minWidth: 0,
      padding: '2rem',
      overflow: 'auto'
    }}>
        <Paragraph style={{
        marginBottom: '1rem'
      }}>
          Midtinnhold. Begge sidepanelene kan åpnes og festes på hver sin side.
        </Paragraph>
        <div style={{
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap'
      }}>
          {!leftOpen && <Button onClick={() => setLeftOpen(true)}>Åpne venstre panel</Button>}
          {!rightOpen && <Button onClick={() => setRightOpen(true)}>Åpne høyre panel</Button>}
        </div>
      </div>

      {/* Høyre side */}
      <SideSheet open={rightOpen} onClose={() => setRightOpen(false)} title="Detaljer" placement="right" size="sm" pinnable pinned={rightPinned} onPinnedChange={setRightPinned}>
        {Array.from({
        length: 12
      }, (_, i) => <Paragraph key={i}>Detaljrad {i + 1}</Paragraph>)}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setRightOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setRightOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(be=(xe=O.parameters)==null?void 0:xe.docs)==null?void 0:be.source}}};var je,Pe,ve;C.parameters={...C.parameters,docs:{...(je=C.parameters)==null?void 0:je.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading" headerDivider={false}>
        <div style={{
        marginTop: 'calc(-1 * var(--ds-size-7))'
      }}>
          <Tabs defaultValue="info">
            <Tabs.List>
              <Tabs.Tab value="info">Info</Tabs.Tab>
              <Tabs.Tab value="details">Detaljer</Tabs.Tab>
              <Tabs.Tab value="history">Historikk</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="info">
              <Paragraph>
                Her vises generell informasjon om objektet. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Paragraph>
              <Paragraph>
                Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
              </Paragraph>
            </Tabs.Panel>
            <Tabs.Panel value="details">
              <Paragraph>Her vises detaljert informasjon om objektet.</Paragraph>
              <Paragraph>
                Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit
                neque, auctor sit amet aliquam vel.
              </Paragraph>
            </Tabs.Panel>
            <Tabs.Panel value="history">
              <Paragraph>Endringshistorikk for objektet.</Paragraph>
              {Array.from({
              length: 5
            }, (_, i) => <Paragraph key={i}>
                  {new Date(2025, 11 - i, 10 - i).toLocaleDateString('nb-NO')} — Endring {i + 1}
                </Paragraph>)}
            </Tabs.Panel>
          </Tabs>
        </div>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(ve=(Pe=C.parameters)==null?void 0:Pe.docs)==null?void 0:ve.source}}};var ke,Oe,Ce;L.parameters={...L.parameters,docs:{...(ke=L.parameters)==null?void 0:ke.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return (
    // Plain position: sticky (see SideSheet.module.css) confined to SideSheet.Layout's own box
    // (Layout doesn't clip overflow, so native sticky containment works) - no offset props,
    // no measurement JS. The panel sticks while scrolling through Layout, and releases before
    // reaching the footer since that's outside Layout's box.
    <>
      <header style={{
        height: TOPBAR_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        padding: '0 1rem',
        background: 'var(--ds-color-accent-base-default, #1e3a5f)',
        color: '#fff'
      }}>
        Topbar (normal i dokumentet, {TOPBAR_HEIGHT}px)
      </header>

      <SideSheet.Layout style={{
        height: '100%'
      }}>
        <PageContent onOpen={() => setOpen(true)} />
        <SideSheet pinnable {...args} open={open} onClose={() => setOpen(false)} title="Heading">
          {Array.from({
            length: 100
          }, (_, i) => <Paragraph key={i}>Content row {i + 1} - scroll for å se dem alle.</Paragraph>)}
          <SideSheetButtons>
            <Button>Click me!</Button>
          </SideSheetButtons>
        </SideSheet>
      </SideSheet.Layout>

      <footer style={{
        height: FOOTER_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        padding: '0 1rem',
        background: 'var(--ds-color-neutral-surface-hover, #eee)'
      }}>
        Footer (normal i dokumentet, {FOOTER_HEIGHT}px)
      </footer>
    </>
  );
}`,...(Ce=(Oe=L.parameters)==null?void 0:Oe.docs)==null?void 0:Ce.source}}};export{g as Default,P as HalfWidth,j as LargeSize,x as LeftPlacement,k as NoBackdrop,m as OpenInNewWindow,y as Pinnable,v as PinnedWithContent,u as Resizable,h as ResizableInWrapper,b as SmallSize,O as TwoSheets,f as WithActionsScrollbarDividers,S as WithBackButton,C as WithTabs,L as WithTopbarAndFooter,Ae as __namedExportsOrder,He as default};
