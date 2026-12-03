import{j as e}from"./iframe-efr0OWRH.js";import{l as v,a as C,d as s,b,C as y,c as f}from"./ConsentDemo-D_ZibQbG.js";import"./preload-helper-Dp1pzeXC.js";const B={title:"Samtykke/ConsentSettingsButton",component:s,tags:["autodocs","kyv"],parameters:{layout:"fullscreen"},argTypes:C,args:v},n={render:({language:r,layout:t})=>e.jsxs(b,{language:r,layout:t,start:"answered",children:[e.jsx(y,{}),e.jsx(s,{}),e.jsx(f,{})]})},a={args:{layout:"banner"},render:({language:r,layout:t})=>e.jsxs(b,{language:r,layout:t,start:"answered",children:[e.jsx(y,{}),e.jsx(s,{})]})},D=["Default","Toppbanner"];var o,i,l,g,d;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout} start="answered">
      {/* Innstillingene åpnes i dialogen (\`floating\`) eller i banneret (\`banner\`), så begge står her. */}
      <ConsentBanner />
      <ConsentSettingsButton />
      <ConsentPreferencesDialog />
    </ConsentDemo>
}`,...(l=(i=n.parameters)==null?void 0:i.docs)==null?void 0:l.source},description:{story:`Knappen slik den ser ut etter at brukeren har svart på banneret. Den vises ikke mens banneret
står oppe — banneret har allerede en «Velg selv»-knapp, og to innganger til det samme i
samme hjørne er bare forvirrende.

I standardvarianten \`floating\` åpner den innstillingene i en modal dialog.`,...(d=(g=n.parameters)==null?void 0:g.docs)==null?void 0:d.description}}};var p,u,m,c,x;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    layout: 'banner'
  },
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout} start="answered">
      <ConsentBanner />
      <ConsentSettingsButton />
    </ConsentDemo>
}`,...(m=(u=a.parameters)==null?void 0:u.docs)==null?void 0:m.source},description:{story:'Med `layout="banner"` åpner knappen innstillingene i banneret øverst på siden, og flytter fokus\ndit. Knappen gjør det samme i begge varianter — setter `activeUI` til `dialog` — og det er\nvarianten som avgjør om dialogen åpnes eller banneret utvides.\n\nHer trengs bare banneret ved siden av knappen; det er banneret som viser innstillingene.',...(x=(c=a.parameters)==null?void 0:c.docs)==null?void 0:x.description}}};export{n as Default,a as Toppbanner,D as __namedExportsOrder,B as default};
