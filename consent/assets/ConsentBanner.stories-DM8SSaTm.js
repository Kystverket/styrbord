import{j as n}from"./iframe-efr0OWRH.js";import{l as d,a as m,C as l,b as u,c as x}from"./ConsentDemo-D_ZibQbG.js";import"./preload-helper-Dp1pzeXC.js";const v={title:"Samtykke/ConsentBanner",component:l,tags:["autodocs","kyv"],parameters:{layout:"fullscreen"},argTypes:m,args:d},e={render:({language:i,layout:g})=>n.jsxs(u,{language:i,layout:g,children:[n.jsx(l,{}),n.jsx(x,{})]})},B=["Default"];var r,t,s,a,o;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout}>
      <ConsentBanner />
      <ConsentPreferencesDialog />
    </ConsentDemo>
}`,...(s=(t=e.parameters)==null?void 0:t.docs)==null?void 0:s.source},description:{story:'Banneret er ikke en modal: det låser verken fokus eller siden bak seg. Et samtykke som er\nframtvunget ved å sperre innholdet er ikke gyldig etter GDPR, og «Godta» og «Avslå» er derfor\nogså likestilte visuelt.\n\nI standardvarianten `floating` må `ConsentPreferencesDialog` stå mountet ved siden av, som her:\n«Velg selv» setter `activeUI` til `dialog`, og da skjuler banneret seg selv. Er ikke dialogen\nder til å ta over, forsvinner banneret uten at noe kommer i stedet.\n\nMed `layout="banner"` ligger det øverst i innholdet, og «Velg selv» utvider banneret med\ninnstillingene.',...(o=(a=e.parameters)==null?void 0:a.docs)==null?void 0:o.description}}};export{e as Default,B as __namedExportsOrder,v as default};
