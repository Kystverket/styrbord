var Z=Object.defineProperty;var s=(v,a)=>Z(v,"name",{value:a,configurable:!0});import{S as $,b3 as r,j as e}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const X=["lucia","christmas","easter","constitution-day","midsummer","halloween"],ae={title:"Komponenter/Tilbakemelding/KyvSpinner",component:r,decorators:[$],tags:["autodocs","kyv"],parameters:{docs:{description:{component:'\nIndeterminate laste-animasjon: et fyrtårn på en grønn øy, med roterende lysstråle og bølger som ruller forbi.\n\nStandard er en strektegning på gjennomsiktig bakgrunn, i samme stil som fyr-ikonet. Med `variant="scene"` får du en fargelagt scene med himmel, hav og øy.\n\nBegge følger fargemodus — sol i lys modus, måne og stjerner i mørk modus (`data-color-scheme`, også `auto`).\n\nBrukes når en operasjon tar ubestemt tid og brukeren trenger visuell tilbakemelding om at noe skjer.\n\n**Egnet til:**\n- Sidelasting\n- API-kall uten kjent varighet\n- Bakgrunnsoperasjoner\n\n**Høytider:**\nMed `season` får fyret en egen høytidsutgave: `lucia`, `christmas`, `easter`, `constitution-day` (17. mai), `midsummer` (sankthans) og `halloween`. Standard er `season="auto"`, som velger ut fra dagens dato og viser ingen pynt resten av året. `season="none"` slår pynten av.\n\n**Tilgjengelighet:**\nKomponenten har `role="status"` og `aria-label` (standard: "Laster"). Animasjonen stoppes automatisk ved `prefers-reduced-motion: reduce`; da står strålen stille.\n        '}}},argTypes:{size:{control:"radio",options:["sm","md","lg"]},variant:{control:"radio",options:["outline","scene"]},season:{control:"select",options:["auto","none",...X]}}},n={args:{size:"md"}},o={args:{size:"sm"}},t={args:{size:"lg"}},i={render:s(()=>e.jsxs("div",{style:{display:"flex",alignItems:"flex-end",gap:"2rem"},children:[e.jsx(r,{size:"sm"}),e.jsx(r,{size:"md"}),e.jsx(r,{size:"lg"})]}),"render")},d={render:s(()=>e.jsxs("div",{style:{display:"flex",gap:"2rem"},children:[e.jsx("div",{"data-color-scheme":"light",style:{background:"var(--ds-color-neutral-background-default)",padding:"1rem"},children:e.jsx(r,{size:"md"})}),e.jsx("div",{"data-color-scheme":"dark",style:{background:"var(--ds-color-neutral-background-default)",padding:"1rem"},children:e.jsx(r,{size:"md"})})]}),"render")},c={args:{size:"md",variant:"scene"}},l={render:s(()=>e.jsxs("div",{style:{display:"flex",gap:"2rem"},children:[e.jsx("div",{"data-color-scheme":"light",children:e.jsx(r,{size:"md",variant:"scene"})}),e.jsx("div",{"data-color-scheme":"dark",children:e.jsx(r,{size:"md",variant:"scene"})})]}),"render")},m={args:{size:"md",variant:"scene",season:"none"}},g={args:{size:"md",variant:"scene",season:"christmas"}},Y=s(({variant:v})=>e.jsx("div",{style:{display:"grid",gap:"1.5rem"},children:["light","dark"].map(a=>e.jsx("div",{"data-color-scheme":a,style:{display:"flex",flexWrap:"wrap",gap:"1.5rem",padding:"1rem",background:"var(--ds-color-neutral-background-default)",color:"var(--ds-color-neutral-text-default)"},children:X.map(y=>e.jsxs("figure",{style:{margin:0,textAlign:"center"},children:[e.jsx(r,{size:"md",variant:v,season:y}),e.jsx("figcaption",{children:y})]},y))},a))}),"SeasonGrid"),p={render:s(()=>e.jsx(Y,{variant:"scene"}),"render")},u={render:s(()=>e.jsx(Y,{variant:"outline"}),"render")},ne=["Default","Small","Large","AllSizes","DayAndNight","Scene","SceneDayAndNight","WithoutSeason","Season","AllSeasons","AllSeasonsOutline"];var S,h,x;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    size: 'md'
  }
}`,...(x=(h=n.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var f,j,k;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  }
}`,...(k=(j=o.parameters)==null?void 0:j.docs)==null?void 0:k.source}}};var z,b,A;t.parameters={...t.parameters,docs:{...(z=t.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  }
}`,...(A=(b=t.parameters)==null?void 0:b.docs)==null?void 0:A.source}}};var K,D,N;i.parameters={...i.parameters,docs:{...(K=i.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    alignItems: 'flex-end',
    gap: '2rem'
  }}>
      <KyvSpinner size="sm" />
      <KyvSpinner size="md" />
      <KyvSpinner size="lg" />
    </div>
}`,...(N=(D=i.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var E,I,O;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '2rem'
  }}>
      <div data-color-scheme="light" style={{
      background: 'var(--ds-color-neutral-background-default)',
      padding: '1rem'
    }}>
        <KyvSpinner size="md" />
      </div>
      <div data-color-scheme="dark" style={{
      background: 'var(--ds-color-neutral-background-default)',
      padding: '1rem'
    }}>
        <KyvSpinner size="md" />
      </div>
    </div>
}`,...(O=(I=d.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var w,B,G;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    size: 'md',
    variant: 'scene'
  }
}`,...(G=(B=c.parameters)==null?void 0:B.docs)==null?void 0:G.source}}};var L,T,W;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '2rem'
  }}>
      <div data-color-scheme="light">
        <KyvSpinner size="md" variant="scene" />
      </div>
      <div data-color-scheme="dark">
        <KyvSpinner size="md" variant="scene" />
      </div>
    </div>
}`,...(W=(T=l.parameters)==null?void 0:T.docs)==null?void 0:W.source}}};var M,_,H;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    size: 'md',
    variant: 'scene',
    season: 'none'
  }
}`,...(H=(_=m.parameters)==null?void 0:_.docs)==null?void 0:H.source}}};var P,R,q;g.parameters={...g.parameters,docs:{...(P=g.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    size: 'md',
    variant: 'scene',
    season: 'christmas'
  }
}`,...(q=(R=g.parameters)==null?void 0:R.docs)==null?void 0:q.source}}};var C,F,J;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <SeasonGrid variant="scene" />
}`,...(J=(F=p.parameters)==null?void 0:F.docs)==null?void 0:J.source}}};var Q,U,V;u.parameters={...u.parameters,docs:{...(Q=u.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => <SeasonGrid variant="outline" />
}`,...(V=(U=u.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};export{p as AllSeasons,u as AllSeasonsOutline,i as AllSizes,d as DayAndNight,n as Default,t as Large,c as Scene,l as SceneDayAndNight,g as Season,o as Small,m as WithoutSeason,ne as __namedExportsOrder,ae as default};
