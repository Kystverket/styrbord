import{S as r,b3 as s,j as e}from"./iframe-DhyR-z0A.js";import"./preload-helper-Dp1pzeXC.js";const t={title:"Components/Feedback/KyvSpinner",component:s,decorators:[r],tags:["autodocs","kyv"],parameters:{docs:{description:{component:`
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
        `}}},argTypes:{size:{control:"radio",options:["sm","md","lg"]},variant:{control:"radio",options:["outline","scene"]}}},o={args:{size:"md"}},i={args:{size:"sm"}},d={args:{size:"lg"}},l={render:()=>e.jsxs("div",{style:{display:"flex",alignItems:"flex-end",gap:"2rem"},children:[e.jsx(s,{size:"sm"}),e.jsx(s,{size:"md"}),e.jsx(s,{size:"lg"})]})},m={render:()=>e.jsxs("div",{style:{display:"flex",gap:"2rem"},children:[e.jsx("div",{"data-color-scheme":"light",style:{background:"var(--ds-color-neutral-background-default)",padding:"1rem"},children:e.jsx(s,{size:"md"})}),e.jsx("div",{"data-color-scheme":"dark",style:{background:"var(--ds-color-neutral-background-default)",padding:"1rem"},children:e.jsx(s,{size:"md"})})]})},g={args:{size:"md",variant:"scene"}},c={render:()=>e.jsxs("div",{style:{display:"flex",gap:"2rem"},children:[e.jsx("div",{"data-color-scheme":"light",children:e.jsx(s,{size:"md",variant:"scene"})}),e.jsx("div",{"data-color-scheme":"dark",children:e.jsx(s,{size:"md",variant:"scene"})})]})},p=["Default","Small","Large","AllSizes","DayAndNight","Scene","SceneDayAndNight"];export{l as AllSizes,m as DayAndNight,o as Default,d as Large,g as Scene,c as SceneDayAndNight,i as Small,p as __namedExportsOrder,t as default};
