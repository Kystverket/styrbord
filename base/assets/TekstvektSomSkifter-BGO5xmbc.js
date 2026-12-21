var c=Object.defineProperty;var r=(t,n)=>c(t,"name",{value:n,configurable:!0});import{j as e,d as s,P as d,c5 as a,ay as k,u as o,M as x}from"./iframe-DNDbd3_C.js";import"./preload-helper-WZGGo0DI.js";const i=["Fiskeoppdrett","Skalldyrhøsting","Tareskog","Havbunnsmineraler"],h=r(()=>e.jsxs(s,{gap:4,className:"sb-unstyled",style:{fontFamily:"var(--ds-font-family)",marginBlock:"var(--ds-size-6)"},children:[e.jsxs(s,{gap:2,children:[e.jsx(d,{"data-size":"sm",children:"Uten: naboene flytter seg når en chip velges"}),e.jsx(s,{horizontal:!0,gap:2,children:i.map(t=>e.jsx(a.Checkbox,{name:"uten",value:t,children:t},t))})]}),e.jsxs(s,{gap:2,children:[e.jsx(d,{"data-size":"sm",children:"Med: ingenting flytter seg"}),e.jsx(s,{horizontal:!0,gap:2,children:i.map(t=>e.jsx(k.Checkbox,{name:"med",value:t,children:t},t))})]})]}),"TekstvektDemo");h.__docgenInfo={description:`Samme chips to ganger: øverst Designsystemets rene Chip, som ikke holder av bredden, nederst
Styrbords. Begge får vektene fra Chip.override.scss. Velg noen og se at chipene øverst skyver
på naboene, mens de nederst står stille.

\`sb-unstyled\` og Styrbords skrift: en MDX-side bruker ellers Storybooks egen skrift og
typografi, og den har ikke vekt 500, så forskjellen ville ikke synes.`,methods:[],displayName:"TekstvektDemo"};function l(t){const n={code:"code",h1:"h1",h2:"h2",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...o(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(x,{title:"Grunnleggende/Typografi/Tekstvekt som skifter"}),`
`,e.jsx(n.h1,{id:"tekstvekt-som-skifter",children:"Tekstvekt som skifter"}),`
`,e.jsx(n.p,{children:`En typografiregel for komponenter der teksten skifter vekt med tilstanden, for eksempel valgt og ikke valgt.
En komponent kan endre vekt for å bedre skille seg fra default-state eller fordi den i aktiv tilstand får mørk
bakgrunn. Unngå å bruke regelen på elementer som kan ha mye tekst.`}),`
`,e.jsx(h,{}),`
`,e.jsx(n.h2,{id:"regelen",children:"Regelen"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Tilstand"}),e.jsx(n.th,{children:"Vekt"}),e.jsx(n.th,{children:"Token"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Ikke valgt, lys bakgrunn"}),e.jsx(n.td,{children:"300"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"--ds-font-weight-regular"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Valgt, ofte mørk bakgrunn"}),e.jsx(n.td,{children:"500"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"--ds-font-weight-medium"})})]})]})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Hvorfor:"}),` Museo Sans 300 er svært tynn og blir for svak på mørk bakgrunn. Byttes fonten eller
brødtekstvekten, bør regelen vurderes på nytt.`]}),`
`,e.jsx(n.h2,{id:"brukes-i",children:"Brukes i"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Komponent"}),e.jsx(n.th,{children:"300"}),e.jsx(n.th,{children:"500"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"Chip.Checkbox"}),", ",e.jsx(n.code,{children:"Chip.Radio"})]}),e.jsx(n.td,{children:"Ikke valgt"}),e.jsx(n.td,{children:"Valgt"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"Chip.Removable"})}),e.jsx(n.td,{children:"–"}),e.jsx(n.td,{children:"Alltid"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:["Valgte i ",e.jsx(n.code,{children:"Suggestion"})]}),e.jsx(n.td,{children:"–"}),e.jsx(n.td,{children:"Alltid"})]})]})]}),`
`,e.jsx(n.h2,{id:"slik-virker-det",children:"Slik virker det"}),`
`,e.jsx(n.p,{children:`En usynlig kopi av teksten i 500, uten høyde, gjør komponenten like bred som den tykke teksten (grepet er
fra Primer). Ulempen er litt luft etter tynn tekst, rundt 1 px for korte ord. Bare ren tekst får holdt av
plass, så hold teksten uten andre elementer.`}),`
`,e.jsx(n.h2,{id:"for-utviklere",children:"For utviklere"}),`
`,e.jsxs(n.p,{children:["Pakk teksten med ",e.jsx(n.code,{children:"reserveWeight"})," fra ",e.jsx(n.code,{children:"src/components/shared/ReservedWeight/"}),` og bytt vekt i CSS. Annen vekt
enn 500 settes med `,e.jsx(n.code,{children:"--kyv-reserved-weight"}),". Se ",e.jsx(n.code,{children:"Chip.tsx"}),", og legg komponenten inn i «Brukes i»."]})]})}r(l,"_createMdxContent");function p(t={}){const{wrapper:n}={...o(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(l,{...t})}):l(t)}r(p,"MDXContent");export{p as default};
