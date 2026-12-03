import{j as e}from"./iframe-efr0OWRH.js";import{l as T,a as A,e as l,b as i,M,o as N}from"./ConsentDemo-D_ZibQbG.js";import"./preload-helper-Dp1pzeXC.js";const _="_prose_t7atr_2",L={prose:_},R={title:"Samtykke/CookieConsent",component:l,tags:["autodocs","kyv"],parameters:{layout:"fullscreen"},argTypes:A,args:T},r={render:({language:n,layout:s})=>e.jsx(i,{language:n,layout:s,children:e.jsx(l,{})})},a={args:{layout:"banner"},render:({language:n,layout:s})=>e.jsx(i,{language:n,layout:s,children:e.jsx(l,{})})},t={render:({language:n,layout:s})=>e.jsx(i,{language:n,layout:s,services:N,children:e.jsx(l,{})})},o={render:({language:n,layout:s})=>e.jsxs(i,{language:n,layout:s,start:"answered",children:[e.jsx(l,{}),e.jsxs("section",{className:L.prose,children:[e.jsx("h2",{children:"Informasjonskapsler"}),e.jsxs("p",{children:["Du kan når som helst ",e.jsx(M,{})," og endre hva vi får lov til å måle."]})]})]})},V=["Default","Toppbanner","UtenSporingstjenester","MedTekstlenke"];var g,d,p,c,m;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout}>
      <CookieConsent />
    </ConsentDemo>
}`,...(p=(d=r.parameters)==null?void 0:d.docs)==null?void 0:p.source},description:{story:`Flatene slik en applikasjon normalt mounter dem: banneret vises til brukeren har svart,
innstillingene åpnes derfra, og innstillingsknappen står igjen i hjørnet etterpå.

Standardvarianten \`floating\` legger banneret fast nederst i vinduet uten å låse siden, og
«Velg selv» åpner innstillingene i en modal dialog. Bytt til \`banner\` under Controls for et
banner øverst i innholdet, slik Designsystemet anbefaler.

Trykk «Nullstill samtykke» for å få banneret tilbake — svaret lagres i en informasjonskapsel
og forsvinner ellers ikke ved reload.`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.description}}};var u,k,x,y,v;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    layout: 'banner'
  },
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout}>
      <CookieConsent />
    </ConsentDemo>
}`,...(x=(k=a.parameters)==null?void 0:k.docs)==null?void 0:x.source},description:{story:'`layout="banner"`: banneret ligger øverst i innholdet og skyver siden ned, slik Designsystemet\nanbefaler, og «Velg selv» utvider banneret med avkrysningsbokser. Krever at `<CookieConsent />`\nstår først i `<body>`, før «Hopp til hovedinnhold».',...(v=(y=a.parameters)==null?void 0:y.docs)==null?void 0:v.description}}};var C,f,j,b,h;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout} services={onlyNecessaryServices}>
      <CookieConsent />
    </ConsentDemo>
}`,...(j=(f=t.parameters)==null?void 0:f.docs)==null?void 0:j.source},description:{story:"Uten tjenester som avhenger av samtykke er det ingenting å spørre om, og verken banner eller\ninnstillingsknapp vises. Resten av samtykkeløsningen mountes likevel, så `useConsent` virker\nsom før.",...(h=(b=t.parameters)==null?void 0:b.docs)==null?void 0:h.description}}};var E,D,B,S,F;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: ({
    language,
    layout
  }) => <ConsentDemo language={language} layout={layout} start="answered">
      <CookieConsent />
      <section className={styles.prose}>
        <h2>Informasjonskapsler</h2>
        <p>
          Du kan når som helst <ManageConsentLink /> og endre hva vi får lov til å måle.
        </p>
      </section>
    </ConsentDemo>
}`,...(B=(D=o.parameters)==null?void 0:D.docs)==null?void 0:B.source},description:{story:"`ManageConsentLink` er alternativet til den flytende knappen: en vanlig tekstlenke som kan\nstå i bunnteksten eller midt i en personvernerklæring.",...(F=(S=o.parameters)==null?void 0:S.docs)==null?void 0:F.description}}};export{r as Default,o as MedTekstlenke,a as Toppbanner,t as UtenSporingstjenester,V as __namedExportsOrder,R as default};
