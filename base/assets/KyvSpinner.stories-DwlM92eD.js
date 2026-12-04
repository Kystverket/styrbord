var T=Object.defineProperty;var s=(E,L)=>T(E,"name",{value:L,configurable:!0});import{S as _,b3 as r,j as e}from"./iframe-BoThZ4Qd.js";import"./preload-helper-WZGGo0DI.js";const O={title:"Components/Feedback/KyvSpinner",component:r,decorators:[_],tags:["autodocs","kyv"],parameters:{docs:{description:{component:`
Indeterminate laste-animasjon: et fyrtårn på en grønn øy, med roterende lysstråle og bølger som ruller forbi.

Standard er en strektegning på gjennomsiktig bakgrunn, i samme stil som fyr-ikonet. Med \`variant="scene"\` får du en fargelagt scene med himmel, hav og øy.

Begge følger fargemodus — sol i lys modus, måne og stjerner i mørk modus (\`data-color-scheme\`, også \`auto\`).

Brukes når en operasjon tar ubestemt tid og brukeren trenger visuell tilbakemelding om at noe skjer.

**Egnet til:**
- Sidelasting
- API-kall uten kjent varighet
- Bakgrunnsoperasjoner

**Tilgjengelighet:**
Komponenten har \`role="status"\` og \`aria-label\` (standard: "Laster"). Animasjonen stoppes automatisk ved \`prefers-reduced-motion: reduce\`; da står strålen stille.
        `}}},argTypes:{size:{control:"radio",options:["sm","md","lg"]},variant:{control:"radio",options:["outline","scene"]}}},a={args:{size:"md"}},n={args:{size:"sm"}},o={args:{size:"lg"}},d={render:s(()=>e.jsxs("div",{style:{display:"flex",alignItems:"flex-end",gap:"2rem"},children:[e.jsx(r,{size:"sm"}),e.jsx(r,{size:"md"}),e.jsx(r,{size:"lg"})]}),"render")},t={render:s(()=>e.jsxs("div",{style:{display:"flex",gap:"2rem"},children:[e.jsx("div",{"data-color-scheme":"light",style:{background:"var(--ds-color-neutral-background-default)",padding:"1rem"},children:e.jsx(r,{size:"md"})}),e.jsx("div",{"data-color-scheme":"dark",style:{background:"var(--ds-color-neutral-background-default)",padding:"1rem"},children:e.jsx(r,{size:"md"})})]}),"render")},i={args:{size:"md",variant:"scene"}},c={render:s(()=>e.jsxs("div",{style:{display:"flex",gap:"2rem"},children:[e.jsx("div",{"data-color-scheme":"light",children:e.jsx(r,{size:"md",variant:"scene"})}),e.jsx("div",{"data-color-scheme":"dark",children:e.jsx(r,{size:"md",variant:"scene"})})]}),"render")},P=["Default","Small","Large","AllSizes","DayAndNight","Scene","SceneDayAndNight"];var l,m,g;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    size: 'md'
  }
}`,...(g=(m=a.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var p,u,v;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  }
}`,...(v=(u=n.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var y,h,S;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  }
}`,...(S=(h=o.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var k,x,j;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    alignItems: 'flex-end',
    gap: '2rem'
  }}>
      <KyvSpinner size="sm" />
      <KyvSpinner size="md" />
      <KyvSpinner size="lg" />
    </div>
}`,...(j=(x=d.parameters)==null?void 0:x.docs)==null?void 0:j.source}}};var z,f,b;t.parameters={...t.parameters,docs:{...(z=t.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(b=(f=t.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var K,A,D;i.parameters={...i.parameters,docs:{...(K=i.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    size: 'md',
    variant: 'scene'
  }
}`,...(D=(A=i.parameters)==null?void 0:A.docs)==null?void 0:D.source}}};var I,N,B;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(B=(N=c.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};export{d as AllSizes,t as DayAndNight,a as Default,o as Large,i as Scene,c as SceneDayAndNight,n as Small,P as __namedExportsOrder,O as default};
