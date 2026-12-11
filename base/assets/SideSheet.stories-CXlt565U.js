var _e=Object.defineProperty;var n=(s,r)=>_e(s,"name",{value:r,configurable:!0});import{bc as a,r as l,j as e,P as i,ah as p,b1 as we,I as Ne,b2 as u,bd as Ie}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const ze={title:"Komponenter/Dialoger og popovere/SideSheet",component:a,tags:["autodocs","beta"],parameters:{layout:"fullscreen",docs:{source:{type:"code"},description:{component:'NB: Anbefales å åpne stories direkte, da det kan bli scroll issues ellers\n\n### Context under panseret\n\nSideSheet består av to uavhengige context-systemer - ingen av dem krever at du bruker context direkte, begge virker bare ut fra hvor du plasserer komponenten i treet:\n\n- **`<SideSheet.Layout>`** pakker inn hovedinnholdet på siden *og* `<SideSheet>` som flex-søsken (se `PageContent` under). Kun nødvendig ved `pinnable` eller `defaultPinned` - det er det som lar det pinnede panelet dytte hovedinnholdet til side via native `position: sticky` + `flex-shrink: 0`. Rene overlay-paneler (uten pinning) trenger den ikke. Glemmer du den, varsler en console-warning.\n- **`<SideSheet.Buttons>`** kan rendres hvor som helst inni en `<SideSheet>`s `children` - f.eks. betinget per "side" (se *Tilbakeknapp*-storyen). Innholdet havner alltid i panelets faste footer, uansett hvor i JSX-en det er deklarert, så footer-knapper kan ligge rett ved innholdet de virker på.'}}},decorators:[s=>e.jsx("div",{style:{height:"40rem"},children:e.jsx(s,{})})]};function c({onOpen:s}){return e.jsxs("div",{style:{padding:"2rem",flex:1,minWidth:0},children:[e.jsx(i,{style:{marginBottom:"1rem"},children:"This is the main page content. When the SideSheet is pinned it repositions itself to sit beside it. This text is just extra long to test the wrapping when the element is overlayed or not"}),e.jsx(p,{onClick:s,children:"Open SideSheet"})]})}n(c,"PageContent");const m=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Heading",children:e.jsx(i,{children:"Side sheet content goes here."})})]})},"Default");m.args={size:"sm"};const S=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Heading",headerAction:e.jsx(we,{content:"Åpne i ny fane",placement:"bottom",children:e.jsx(p,{variant:"ghost",color:"neutral",size:"sm",icon:!0,"aria-label":"Åpne i ny fane",onClick:n(()=>window.open("https://vg.no","_blank","noopener,noreferrer"),"onClick"),children:e.jsx(Ne,{material:"open_in_new",size:"md"})})}),children:e.jsx(i,{children:'Side sheet content with an "open in new window" action in the header.'})})]})},"OpenInNewWindow");S.storyName="Åpne i nytt vindu";const f=n(s=>{const[r,t]=l.useState(!1),[d,o]=l.useState("page1");return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>{o("page1"),t(!0)},"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:d==="page2"?"Heading to Page 2":"Heading",showBackButton:d==="page2",onBack:n(()=>o("page1"),"onBack"),children:d==="page1"?e.jsxs(e.Fragment,{children:[e.jsx(i,{children:"Page 1"}),e.jsx(a.Buttons,{children:e.jsx(p,{variant:"filled",onClick:n(()=>o("page2"),"onClick"),children:"Next page"})})]}):e.jsxs(e.Fragment,{children:[e.jsx(i,{children:"Page 2. Use the back button in the header or footer to return."}),e.jsx(a.Buttons,{children:e.jsx(p,{onClick:n(()=>o("page1"),"onClick"),children:"Back"})})]})})]})},"WithBackButton");f.storyName="Tilbakeknapp";const y=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsxs(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Heading",children:[Array.from({length:20},(d,o)=>e.jsxs(i,{children:["Content row ",o+1," - scroll to see all rows."]},o)),e.jsxs(a.Buttons,{children:[e.jsx(p,{variant:"filled",onClick:n(()=>t(!1),"onClick"),children:"Lagre"}),e.jsx(p,{variant:"outline",onClick:n(()=>t(!1),"onClick"),children:"Avbryt"})]})]})]})},"WithActionsScrollbarDividers");y.storyName="Buttons, scrollbar og dividers";const x=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsxs(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Heading",pinnable:!0,defaultPinned:!1,children:[Array.from({length:20},(d,o)=>e.jsxs(i,{children:["Content row ",o+1," - klikk pin-ikonet for å feste panelet ved siden av innholdet."]},o)),e.jsxs(a.Buttons,{children:[e.jsx(p,{variant:"filled",onClick:n(()=>t(!1),"onClick"),children:"Lagre"}),e.jsx(p,{variant:"outline",onClick:n(()=>t(!1),"onClick"),children:"Avbryt"})]})]})]})},"Pinnable");x.storyName="Pinnbar (overlay ↔ push)";const h=n(s=>{const[r,t]=l.useState(!0),[d,o]=l.useState(!0);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsxs(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Justerbar bredde",pinnable:!0,pinned:d,onPinnedChange:o,children:[e.jsx(i,{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."}),e.jsx(i,{children:"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."}),e.jsxs(i,{style:{marginTop:"2rem"},children:["Dra i kanten mot innholdet for å endre bredden, eller fokuser den med Tab og bruk piltastene (hold Shift for større steg). Dobbeltklikk på kanten for å gå tilbake til ",e.jsx("code",{children:"size"}),"."]})]})]})},"Resizable");h.storyName="Justerbar bredde";h.args={allowResize:!0};const g=n(s=>{const[r,t]=l.useState(!0),[d,o]=l.useState(!0);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx("div",{style:{display:"flex",flexShrink:0},children:e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Grenser for bredde",pinnable:!0,pinned:d,onPinnedChange:o,children:e.jsxs(i,{children:["Panelet ligger i en egen celle inne i ",e.jsx("code",{children:"SideSheet.Layout"}),", og har"," ",e.jsx("code",{children:"minWidth={400}"})," og ",e.jsx("code",{children:"maxWidth={800}"}),". Det kan dras mellom 400 og 800 px, men aldri bredere enn 80 % av layouten."]})})})]})},"ResizableInWrapper");g.storyName="Justerbar bredde med grenser";g.args={allowResize:!0,minWidth:400,maxWidth:800};const b=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsxs(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Left panel",placement:"left",pinnable:!0,defaultPinned:!1,children:[e.jsx(i,{children:"Left panel content."}),e.jsxs(a.Buttons,{children:[e.jsx(p,{variant:"filled",onClick:n(()=>t(!1),"onClick"),children:"Lagre"}),e.jsx(p,{variant:"outline",onClick:n(()=>t(!1),"onClick"),children:"Avbryt"})]})]}),e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")})]})},"LeftPlacement");b.storyName="Venstre plassering";const j=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"sm (400px)",size:"sm",children:e.jsx(i,{children:"Small side sheet."})})]})},"SmallSize");j.storyName="Størrelse: sm";const P=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"lg (800px)",size:"lg",children:e.jsx(i,{children:"Large side sheet."})})]})},"LargeSize");P.storyName="Størrelse: lg";const v=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"50% width",size:"50%",children:e.jsx(i,{children:"Half-width side sheet."})})]})},"HalfWidth");v.storyName="Størrelse: 50%";const k=n(s=>{const[r,t]=l.useState(!0),[d,o]=l.useState(!0);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsxs(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Pinned with content",pinnable:!0,pinned:d,onPinnedChange:o,headerDivider:!0,footerDivider:!0,children:[Array.from({length:25},(w,_)=>e.jsxs(i,{children:["Rad ",_+1," - Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio"]},_)),e.jsxs(a.Buttons,{children:[e.jsx(p,{variant:"filled",onClick:n(()=>t(!1),"onClick"),children:"Lagre"}),e.jsx(p,{variant:"outline",onClick:n(()=>t(!1),"onClick"),children:"Avbryt"})]})]})]})},"PinnedWithContent");k.storyName="Pinned";const O=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Ingen bakgrunn",backdrop:!1,children:e.jsx(i,{children:"Overlay without backdrop dimming."})})]})},"NoBackdrop");O.storyName="Overlay uten bakgrunn";const C=n(()=>{const[s,r]=l.useState(!0),[t,d]=l.useState(!0),[o,w]=l.useState(!0),[_,Be]=l.useState(!0);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(a,{open:s,onClose:n(()=>r(!1),"onClose"),title:"Navigasjon",placement:"left",size:"sm",pinnable:!0,pinned:o,onPinnedChange:w,children:Array.from({length:12},(Te,T)=>e.jsxs(i,{children:["Navigasjonsrad ",T+1]},T))}),e.jsxs("div",{style:{flex:1,minWidth:0,padding:"2rem",overflow:"auto"},children:[e.jsx(i,{style:{marginBottom:"1rem"},children:"Midtinnhold. Begge sidepanelene kan åpnes og festes på hver sin side."}),e.jsxs("div",{style:{display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[!s&&e.jsx(p,{onClick:n(()=>r(!0),"onClick"),children:"Åpne venstre panel"}),!t&&e.jsx(p,{onClick:n(()=>d(!0),"onClick"),children:"Åpne høyre panel"})]})]}),e.jsxs(a,{open:t,onClose:n(()=>d(!1),"onClose"),title:"Detaljer",placement:"right",size:"sm",pinnable:!0,pinned:_,onPinnedChange:Be,children:[Array.from({length:12},(Te,T)=>e.jsxs(i,{children:["Detaljrad ",T+1]},T)),e.jsxs(a.Buttons,{children:[e.jsx(p,{variant:"filled",onClick:n(()=>d(!1),"onClick"),children:"Lagre"}),e.jsx(p,{variant:"outline",onClick:n(()=>d(!1),"onClick"),children:"Avbryt"})]})]})]})},"TwoSheets");C.storyName="To paneler (venstre + høyre)";const L=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsx(a,{...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Heading",headerDivider:!1,children:e.jsx("div",{style:{marginTop:"calc(-1 * var(--ds-size-7))"},children:e.jsxs(u,{defaultValue:"info",children:[e.jsxs(u.List,{children:[e.jsx(u.Tab,{value:"info",children:"Info"}),e.jsx(u.Tab,{value:"details",children:"Detaljer"}),e.jsx(u.Tab,{value:"history",children:"Historikk"})]}),e.jsxs(u.Panel,{value:"info",children:[e.jsx(i,{children:"Her vises generell informasjon om objektet. Lorem ipsum dolor sit amet, consectetur adipiscing elit."}),e.jsx(i,{children:"Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas."})]}),e.jsxs(u.Panel,{value:"details",children:[e.jsx(i,{children:"Her vises detaljert informasjon om objektet."}),e.jsx(i,{children:"Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit neque, auctor sit amet aliquam vel."})]}),e.jsxs(u.Panel,{value:"history",children:[e.jsx(i,{children:"Endringshistorikk for objektet."}),Array.from({length:5},(d,o)=>e.jsxs(i,{children:[new Date(2025,11-o,10-o).toLocaleDateString("nb-NO")," — Endring ",o+1]},o))]})]})})})]})},"WithTabs");L.storyName="Med Tabs";const N=64,I=56,B=n(s=>{const[r,t]=l.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsxs("header",{style:{height:N,display:"flex",alignItems:"center",padding:"0 1rem",background:"var(--ds-color-accent-base-default, #1e3a5f)",color:"#fff"},children:["Topbar (normal i dokumentet, ",N,"px)"]}),e.jsxs(a.Layout,{style:{height:"100%"},children:[e.jsx(c,{onOpen:n(()=>t(!0),"onOpen")}),e.jsxs(a,{pinnable:!0,...s,open:r,onClose:n(()=>t(!1),"onClose"),title:"Heading",children:[Array.from({length:100},(d,o)=>e.jsxs(i,{children:["Content row ",o+1," - scroll for å se dem alle."]},o)),e.jsx(Ie,{children:e.jsx(p,{children:"Click me!"})})]})]}),e.jsxs("footer",{style:{height:I,display:"flex",alignItems:"center",padding:"0 1rem",background:"var(--ds-color-neutral-surface-hover, #eee)"},children:["Footer (normal i dokumentet, ",I,"px)"]})]})},"WithTopbarAndFooter");B.storyName="Med topbar og footer (sticky)";m.__docgenInfo={description:"",methods:[],displayName:"Default"};S.__docgenInfo={description:"",methods:[],displayName:"OpenInNewWindow"};f.__docgenInfo={description:"",methods:[],displayName:"WithBackButton"};y.__docgenInfo={description:"",methods:[],displayName:"WithActionsScrollbarDividers"};x.__docgenInfo={description:"",methods:[],displayName:"Pinnable"};h.__docgenInfo={description:"",methods:[],displayName:"Resizable"};g.__docgenInfo={description:"",methods:[],displayName:"ResizableInWrapper"};b.__docgenInfo={description:"",methods:[],displayName:"LeftPlacement"};j.__docgenInfo={description:"",methods:[],displayName:"SmallSize"};P.__docgenInfo={description:"",methods:[],displayName:"LargeSize"};v.__docgenInfo={description:"",methods:[],displayName:"HalfWidth"};k.__docgenInfo={description:"",methods:[],displayName:"PinnedWithContent"};O.__docgenInfo={description:"",methods:[],displayName:"NoBackdrop"};C.__docgenInfo={description:"",methods:[],displayName:"TwoSheets"};L.__docgenInfo={description:"",methods:[],displayName:"WithTabs"};B.__docgenInfo={description:"",methods:[],displayName:"WithTopbarAndFooter"};const De=["Default","OpenInNewWindow","WithBackButton","WithActionsScrollbarDividers","Pinnable","Resizable","ResizableInWrapper","LeftPlacement","SmallSize","LargeSize","HalfWidth","PinnedWithContent","NoBackdrop","TwoSheets","WithTabs","WithTopbarAndFooter"];var H,A,W;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading">
        <Paragraph>Side sheet content goes here.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(W=(A=m.parameters)==null?void 0:A.docs)==null?void 0:W.source}}};var z,D,q;S.parameters={...S.parameters,docs:{...(z=S.parameters)==null?void 0:z.docs,source:{originalSource:`args => {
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
}`,...(q=(D=S.parameters)==null?void 0:D.docs)==null?void 0:q.source}}};var R,E,F;f.parameters={...f.parameters,docs:{...(R=f.parameters)==null?void 0:R.docs,source:{originalSource:`args => {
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
}`,...(F=(E=f.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};var G,J,V;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`args => {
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
}`,...(V=(J=y.parameters)==null?void 0:J.docs)==null?void 0:V.source}}};var M,U,K;x.parameters={...x.parameters,docs:{...(M=x.parameters)==null?void 0:M.docs,source:{originalSource:`args => {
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
}`,...(K=(U=x.parameters)==null?void 0:U.docs)==null?void 0:K.source}}};var X,Q,Y;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`args => {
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
}`,...(Y=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:Y.source}}};var Z,$,ee;g.parameters={...g.parameters,docs:{...(Z=g.parameters)==null?void 0:Z.docs,source:{originalSource:`args => {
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
}`,...(ee=($=g.parameters)==null?void 0:$.docs)==null?void 0:ee.source}}};var ne,te,ae;b.parameters={...b.parameters,docs:{...(ne=b.parameters)==null?void 0:ne.docs,source:{originalSource:`args => {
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
}`,...(ae=(te=b.parameters)==null?void 0:te.docs)==null?void 0:ae.source}}};var se,re,ie;j.parameters={...j.parameters,docs:{...(se=j.parameters)==null?void 0:se.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="sm (400px)" size="sm">
        <Paragraph>Small side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(ie=(re=j.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var oe,le,de;P.parameters={...P.parameters,docs:{...(oe=P.parameters)==null?void 0:oe.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="lg (800px)" size="lg">
        <Paragraph>Large side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(de=(le=P.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var pe,ce,ue;v.parameters={...v.parameters,docs:{...(pe=v.parameters)==null?void 0:pe.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="50% width" size="50%">
        <Paragraph>Half-width side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(ue=(ce=v.parameters)==null?void 0:ce.docs)==null?void 0:ue.source}}};var he,ge,me;k.parameters={...k.parameters,docs:{...(he=k.parameters)==null?void 0:he.docs,source:{originalSource:`args => {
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
}`,...(me=(ge=k.parameters)==null?void 0:ge.docs)==null?void 0:me.source}}};var Se,fe,ye;O.parameters={...O.parameters,docs:{...(Se=O.parameters)==null?void 0:Se.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <SideSheet.Layout style={{
    height: '100%'
  }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Ingen bakgrunn" backdrop={false}>
        <Paragraph>Overlay without backdrop dimming.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>;
}`,...(ye=(fe=O.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var xe,be,je;C.parameters={...C.parameters,docs:{...(xe=C.parameters)==null?void 0:xe.docs,source:{originalSource:`() => {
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
}`,...(je=(be=C.parameters)==null?void 0:be.docs)==null?void 0:je.source}}};var Pe,ve,ke;L.parameters={...L.parameters,docs:{...(Pe=L.parameters)==null?void 0:Pe.docs,source:{originalSource:`args => {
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
}`,...(ke=(ve=L.parameters)==null?void 0:ve.docs)==null?void 0:ke.source}}};var Oe,Ce,Le;B.parameters={...B.parameters,docs:{...(Oe=B.parameters)==null?void 0:Oe.docs,source:{originalSource:`args => {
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
}`,...(Le=(Ce=B.parameters)==null?void 0:Ce.docs)==null?void 0:Le.source}}};export{m as Default,v as HalfWidth,P as LargeSize,b as LeftPlacement,O as NoBackdrop,S as OpenInNewWindow,x as Pinnable,k as PinnedWithContent,h as Resizable,g as ResizableInWrapper,j as SmallSize,C as TwoSheets,y as WithActionsScrollbarDividers,f as WithBackButton,L as WithTabs,B as WithTopbarAndFooter,De as __namedExportsOrder,ze as default};
