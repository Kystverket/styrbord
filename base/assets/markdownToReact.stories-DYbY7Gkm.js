import{S as n,bo as t,j as o,aK as r}from"./iframe-DhyR-z0A.js";import{a as s}from"./atlas 1-DK2KYHpu.js";import"./preload-helper-Dp1pzeXC.js";const m={title:"Components/Data display/MarkdownToReact",component:t,decorators:[e=>o.jsx(r.Provider,{value:{deriveFileInfosFromStorageIds:a},children:o.jsx(e,{})}),n],tags:["autodocs","kyv","beta"],argTypes:{markdown:{control:"text"}}},a=async()=>new Promise(e=>{setTimeout(()=>{e([{storageId:"image://86062b3c-ebc8-48d0-9d08-8c282f5d8c69",previewUri:s}])},300)}),l={args:{markdown:"**MarkdownToReact** er en komponent som lar deg rendere markdown som React-komponenter."}},c={args:{markdown:`# Overskrift nivå 1
## Overskrift nivå 2`}},g={args:{markdown:"**Fet tekst** og *kursiv tekst* kan kombineres.\n\nDu kan også bruke `inline kode`."}},p={args:{markdown:`## Uordnet liste
* Første element
* Andre element
* Tredje element

## Ordnet liste
1. Første steg
2. Andre steg
3. Tredje steg`}},w={args:{markdown:"Her er et eksempel på en kodeblokk:\n\n```typescript\nconst hilsen = (navn: string): string => {\n  return `Hei, ${navn}!`;\n};\n\nconsole.log(hilsen('verden'));\n```"}},v={args:{markdown:"Se [Kystverkets nettside](https://www.kystverket.no) for mer informasjon."}},b={args:{markdown:`# Velkommen til MarkdownToReact

Denne komponenten lar deg **rendere markdown** som React-komponenter.


# Overskrift 1

## Funksjoner




litt mellom

- Støtter *kursiv* og **fet** tekst
- Lister (ordnet og uordnet)
- [Lenker](https://www.kystverket.no)
- Kodeblokker og \`inline kode\`

## Eksempel på kode

\`\`\`typescript
import MarkdownToReact from './markdownToReact';

const App = () => (
  <MarkdownToReact markdown="**Hei verden!**" />
);
\`\`\``}},f={parameters:{docs:{source:{type:"code"}}},args:{markdown:`
# Noe kul markdown

## Med et bilde som ikke resolver
![Et bilde av en skillingsbolle på havet](image://128asdnsaj-dnb1-asj1-9d11-sajdnj1jo)

## og et bilde som resolver!
![Atlas.png](image://86062b3c-ebc8-48d0-9d08-8c282f5d8c69)
`},render:e=>o.jsx(t,{...e})},u=["Default","Headings","TextFormatting","Lists","CodeBlock","Links","Combined","ResolveImageRefExample"];export{w as CodeBlock,b as Combined,l as Default,c as Headings,v as Links,p as Lists,f as ResolveImageRefExample,g as TextFormatting,u as __namedExportsOrder,m as default};
