var i=Object.defineProperty;var s=(n,e)=>i(n,"name",{value:e,configurable:!0});import{u as d,j as r,M as l}from"./iframe-D43B1CCs.js";import"./preload-helper-WZGGo0DI.js";function t(n){const e={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...d(),...n.components};return r.jsxs(r.Fragment,{children:[r.jsx(l,{title:"Patterns/Introduksjon"}),`
`,r.jsx(e.h1,{id:"mønstre",children:"Mønstre"}),`
`,r.jsxs(e.p,{children:["Komponentene viser hver byggekloss for seg. Her under ",r.jsx(e.strong,{children:"Patterns"}),` viser vi hvordan de settes sammen til
noe en løsning faktisk trenger: skjemaer, dashbord, hele sider.`]}),`
`,r.jsx(e.h2,{id:"kategorier",children:"Kategorier"}),`
`,r.jsxs(e.table,{children:[r.jsx(e.thead,{children:r.jsxs(e.tr,{children:[r.jsx(e.th,{children:"Gruppe"}),r.jsx(e.th,{children:"Innhold"})]})}),r.jsxs(e.tbody,{children:[r.jsxs(e.tr,{children:[r.jsx(e.td,{children:r.jsx(e.code,{children:"Patterns/Showcase"})}),r.jsx(e.td,{children:"Oversikt over Designsystemet-temaet med Kystverket-profil"})]}),r.jsxs(e.tr,{children:[r.jsx(e.td,{children:r.jsx(e.code,{children:"Patterns/Forms"})}),r.jsx(e.td,{children:"Eksempelskjemaer: felter, validering, feiloppsummering, steg"})]}),r.jsxs(e.tr,{children:[r.jsx(e.td,{children:r.jsx(e.code,{children:"Patterns/Dashboards"})}),r.jsx(e.td,{children:"Oversikter med kort, tabeller, nøkkeltall og filtre"})]}),r.jsxs(e.tr,{children:[r.jsx(e.td,{children:r.jsx(e.code,{children:"Patterns/Pages"})}),r.jsxs(e.td,{children:["Hele sider med ",r.jsx(e.code,{children:"Header"}),", ",r.jsx(e.code,{children:"PageHeading"}),", innhold og ",r.jsx(e.code,{children:"Footer"})]})]})]})]}),`
`,r.jsxs(e.p,{children:["Finnes ikke gruppen du trenger, legg til en ny under ",r.jsx(e.code,{children:"Patterns/"}),"."]}),`
`,r.jsx(e.h2,{id:"slik-legger-du-til-et-mønster",children:"Slik legger du til et mønster"}),`
`,r.jsxs(e.p,{children:["Se ",r.jsx(e.code,{children:"Forms/Soknadsskjema/"}),` for et komplett eksempel. Et mønster er tre filer i
`,r.jsx(e.code,{children:"base/storybook/stories/patterns/<Gruppe>/<Navn>/"}),":"]}),`
`,r.jsxs(e.table,{children:[r.jsx(e.thead,{children:r.jsxs(e.tr,{children:[r.jsx(e.th,{children:"Fil"}),r.jsx(e.th,{children:"Innhold"})]})}),r.jsxs(e.tbody,{children:[r.jsxs(e.tr,{children:[r.jsx(e.td,{children:r.jsx(e.code,{children:"README.md"})}),r.jsxs(e.td,{children:[r.jsx(e.code,{children:"# Tittel"}),", ett avsnitt om hva det er, så når det brukes, reglene og korte kodeeksempler. Det er denne som følger med pakken"]})]}),r.jsxs(e.tr,{children:[r.jsx(e.td,{children:r.jsx(e.code,{children:"<Navn>.tsx"})}),r.jsx(e.td,{children:"En levende demo av mønsteret, som vises i Storybook"})]}),r.jsxs(e.tr,{children:[r.jsx(e.td,{children:r.jsx(e.code,{children:"<Navn>.stories.tsx"})}),r.jsxs(e.td,{children:["Historien, med tittelen ",r.jsx(e.code,{children:"Patterns/<Gruppe>/<Navn>"})," og README-en som dokumentasjon"]})]})]})]}),`
`,r.jsx(e.p,{children:"Regler:"}),`
`,r.jsxs(e.ol,{children:[`
`,r.jsx(e.li,{children:`README-en er mønsteret. Skriv reglene og begrunnelsen der, og vis bare kode for det som handler om
Styrbord: hvilke komponenter, hvilke props, hvordan de kobles sammen. La validering, tilstand og
datahenting være opp til applikasjonen.`}),`
`,r.jsxs(e.li,{children:["Kodeeksemplene i README-en importerer fra ",r.jsx(e.code,{children:"@kystverket/styrbord"}),`. Bygget stopper hvis et eksempel
importerer fra `,r.jsx(e.code,{children:"~/"}),"."]}),`
`,r.jsxs(e.li,{children:["Demoen importerer fra ",r.jsx(e.code,{children:"~/main"}),`, ikke fra komponentmappene, så den bare bruker det en applikasjon har
tilgang til.`]}),`
`,r.jsxs(e.li,{children:["Bruk ",r.jsx(e.code,{children:"Surface"})," til layout, ikke ",r.jsx(e.code,{children:"Box"}),"."]}),`
`]}),`
`,r.jsx(e.h2,{id:"mønstrene-følger-med-pakken",children:"Mønstrene følger med pakken"}),`
`,r.jsxs(e.p,{children:[r.jsx(e.code,{children:"npm run build"})," kopierer README-en (ikke demoen eller historien) til ",r.jsx(e.code,{children:"dist/docs/patterns/"}),` og lager en
oversikt. Applikasjoner og KI-verktøy finner dem i
`,r.jsx(e.code,{children:"node_modules/@kystverket/styrbord/dist/docs/"}),`, for den versjonen de har installert. Mapper uten
`,r.jsx(e.code,{children:"README.md"})," (som Showcase) blir bare i Storybook."]})]})}s(t,"_createMdxContent");function a(n={}){const{wrapper:e}={...d(),...n.components};return e?r.jsx(e,{...n,children:r.jsx(t,{...n})}):t(n)}s(a,"MDXContent");export{a as default};
