import{j as n}from"./iframe-efr0OWRH.js";import{l as d,a as m,c as l,b as u}from"./ConsentDemo-D_ZibQbG.js";import"./preload-helper-Dp1pzeXC.js";const f={title:"Samtykke/ConsentPreferencesDialog",component:l,tags:["autodocs","kyv"],parameters:{layout:"fullscreen"},argTypes:m,args:d},e={render:({language:i,layout:g})=>n.jsx(u,{language:i,layout:g,start:"dialog",children:n.jsx(l,{})})},y=["Default"];var a,s,t,r,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout} start="dialog">
      <ConsentPreferencesDialog />
    </ConsentDemo>
}`,...(t=(s=e.parameters)==null?void 0:s.docs)==null?void 0:t.source},description:{story:`Dialogen åpnet med én gang. Den brukes i standardvarianten \`floating\`; med \`layout="banner"\`
åpnes innstillingene i selve banneret, og dialogen rendrer ingenting.

Kategoriene og kapseltabellene er utledet av tjenestelista — det er ingen fast liste i
komponenten. Plausible havner i «alltid på»-seksjonen fordi den går uten samtykke, mens
Hotjar og PostHog får hver sin avkrysningsboks.`,...(o=(r=e.parameters)==null?void 0:r.docs)==null?void 0:o.description}}};export{e as Default,y as __namedExportsOrder,f as default};
