var H=Object.defineProperty;var s=(e,o)=>H(e,"name",{value:o,configurable:!0});import{r as m,c4 as a,j as r,P as C}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const p="styrbord-color-scheme",F="(prefers-color-scheme: dark)",u=new Set;let l;function I(e){return e==="light"||e==="dark"}s(I,"isColorScheme");function K(){try{const e=localStorage.getItem(p);return I(e)?e:"system"}catch{return"system"}}s(K,"readStored");function V(){return window.matchMedia(F).matches?"dark":"light"}s(V,"systemScheme$1");function M(){const e=l??K();return`${e}:${e==="system"?V():e}`}s(M,"getSnapshot");function W(){return"system:light"}s(W,"getServerSnapshot");function Y(e){u.add(e);const o=window.matchMedia(F);o.addEventListener("change",e);const n=s(t=>{t.key===p&&(l=I(t.newValue)?t.newValue:"system",e())},"onStorage");return window.addEventListener("storage",n),()=>{u.delete(e),o.removeEventListener("change",e),window.removeEventListener("storage",n)}}s(Y,"subscribe");function B(e){l=e===V()?"system":e;try{l==="system"?localStorage.removeItem(p):localStorage.setItem(p,l)}catch{}u.forEach(o=>o())}s(B,"setColorScheme");function D(){const e=m.useSyncExternalStore(Y,M,W),[o,n]=e.split(":"),t=o==="system";return m.useEffect(()=>{document.documentElement.setAttribute("data-color-scheme",t?"auto":n)},[t,n]),[n,B,t]}s(D,"useColorScheme");const q={title:"Komponenter/Handlinger/ColorSchemeToggle",component:a,tags:["autodocs","kyv"],args:{colorScheme:"light",onColorSchemeChange:s(()=>{},"onColorSchemeChange"),variant:"mono","data-size":"md"},argTypes:{colorScheme:{control:!1},onColorSchemeChange:{control:!1},variant:{control:"inline-radio",options:["mono","color","icon"]},"data-size":{control:"inline-radio",options:["xs","sm","md","lg","xl"]}},parameters:{docs:{description:{component:'Rund knapp som bytter mellom lys og mørk modus. I lys modus står sola over havet; i mørk modus synker den bak horisonten og månen og tre stjerner kommer fram. Komponenten er kontrollert — bruk `useColorScheme`. Som standard følger siden systeminnstillingen (`data-color-scheme="auto"` på `<html>`). Velger brukeren noe annet enn systemet, lagres valget i `localStorage` (`styrbord-color-scheme`); velger de det systemet viser, slettes valget og siden følger systemet igjen. Tilgjengelig navn beskriver handlingen («Bytt til mørk modus») og bytter med tilstanden, så knappen har ikke `aria-pressed`. `mono` (standard) er et strekikon i `primary-base-default` som følger sidens fargemodus; `color` har himmel, hav og gul sol med faste farger; `icon` er bare en fylt lyspære (lys) eller måne (mørk) innenfor kanten, uten himmel og hav, laget for de små størrelsene (`xs`, `sm`) der scenen blir for detaljert. Animasjonen er den samme. Størrelse settes med `data-size`: `xs` ≈ 16 px, `sm` ≈ 24 px, `md` ≈ 32 px (standard), `lg` ≈ 48 px og `xl` ≈ 64 px.'}}}},y=s(()=>window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light","systemScheme"),h=s(({"data-color-scheme":e,children:o})=>r.jsx("div",{"data-color-scheme":e,style:{display:"flex",alignItems:"center",gap:"var(--ds-size-4)",padding:"var(--ds-size-6)",borderRadius:"var(--ds-border-radius-lg)",background:"var(--ds-color-neutral-background-default)",color:"var(--ds-color-neutral-text-default)"},children:o}),"Page"),i={render:s(e=>{const[o,n]=m.useState(y);return r.jsxs(h,{"data-color-scheme":o,children:[r.jsx(a,{...e,colorScheme:o,onColorSchemeChange:n}),r.jsxs(C,{children:["Fargemodus: ",o]})]})},"render")},d={render:s(()=>{const[e,o]=m.useState(y);return r.jsxs(h,{"data-color-scheme":e,children:[r.jsx(a,{colorScheme:e,onColorSchemeChange:o,variant:"mono"}),r.jsx(a,{colorScheme:e,onColorSchemeChange:o,variant:"color"}),r.jsx(a,{colorScheme:e,onColorSchemeChange:o,variant:"icon"})]})},"render")},g={render:s(()=>{const[e,o]=m.useState(y),n=["xs","sm","md","lg","xl"];return r.jsx("div",{style:{display:"grid",gap:"var(--ds-size-4)"},children:["mono","color","icon"].map(t=>r.jsx(h,{"data-color-scheme":e,children:n.map(v=>r.jsx(a,{colorScheme:e,onColorSchemeChange:o,variant:t,"data-size":v},v))},t))})},"render")},S={render:s(()=>{const e=s(()=>{},"noop");return r.jsx("div",{style:{display:"grid",gap:"var(--ds-size-4)"},children:["light","dark"].map(o=>r.jsxs(h,{"data-color-scheme":o,children:[r.jsx(a,{colorScheme:o,onColorSchemeChange:e,variant:"mono"}),r.jsx(a,{colorScheme:o,onColorSchemeChange:e,variant:"color"}),r.jsx(a,{colorScheme:o,onColorSchemeChange:e,variant:"icon"}),r.jsx(C,{children:o})]},o))})},"render")},c={render:s(e=>{const[o,n,t]=D();return r.jsxs(h,{"data-color-scheme":o,children:[r.jsx(a,{...e,colorScheme:o,onColorSchemeChange:n}),r.jsx(C,{children:t?`Følger systemet (${o}).`:`Lagret valg: ${o}. Last siden på nytt — valget blir stående.`})]})},"render")},J=["Preview","Variants","Sizes","AllStates","WithHook"];var k,f,x;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => {
    const [colorScheme, setColorScheme] = useState<ColorScheme>(systemScheme); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    return <Page data-color-scheme={colorScheme}>
        <ColorSchemeToggle {...args} colorScheme={colorScheme} onColorSchemeChange={setColorScheme} />
        <Paragraph>Fargemodus: {colorScheme}</Paragraph>
      </Page>;
  }
}`,...(x=(f=i.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var j,b,w;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => {
    const [colorScheme, setColorScheme] = useState<ColorScheme>(systemScheme); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    return <Page data-color-scheme={colorScheme}>
        <ColorSchemeToggle colorScheme={colorScheme} onColorSchemeChange={setColorScheme} variant="mono" />
        <ColorSchemeToggle colorScheme={colorScheme} onColorSchemeChange={setColorScheme} variant="color" />
        <ColorSchemeToggle colorScheme={colorScheme} onColorSchemeChange={setColorScheme} variant="icon" />
      </Page>;
  }
}`,...(w=(b=d.parameters)==null?void 0:b.docs)==null?void 0:w.source}}};var P,z,E;g.parameters={...g.parameters,docs:{...(P=g.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => {
    const [colorScheme, setColorScheme] = useState<ColorScheme>(systemScheme); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
    return <div style={{
      display: 'grid',
      gap: 'var(--ds-size-4)'
    }}>
        {(['mono', 'color', 'icon'] as const).map(variant => <Page key={variant} data-color-scheme={colorScheme}>
            {sizes.map(size => <ColorSchemeToggle key={size} colorScheme={colorScheme} onColorSchemeChange={setColorScheme} variant={variant} data-size={size} />)}
          </Page>)}
      </div>;
  }
}`,...(E=(z=g.parameters)==null?void 0:z.docs)==null?void 0:E.source}}};var R,T,O;S.parameters={...S.parameters,docs:{...(R=S.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => {
    const noop = () => {};
    return <div style={{
      display: 'grid',
      gap: 'var(--ds-size-4)'
    }}>
        {(['light', 'dark'] as const).map(scheme => <Page key={scheme} data-color-scheme={scheme}>
            <ColorSchemeToggle colorScheme={scheme} onColorSchemeChange={noop} variant="mono" />
            <ColorSchemeToggle colorScheme={scheme} onColorSchemeChange={noop} variant="color" />
            <ColorSchemeToggle colorScheme={scheme} onColorSchemeChange={noop} variant="icon" />
            <Paragraph>{scheme}</Paragraph>
          </Page>)}
      </div>;
  }
}`,...(O=(T=S.parameters)==null?void 0:T.docs)==null?void 0:O.source}}};var A,L,N,$,_;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: args => {
    const [colorScheme, setColorScheme, followsSystem] = useColorScheme(); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    return <Page data-color-scheme={colorScheme}>
        <ColorSchemeToggle {...args} colorScheme={colorScheme} onColorSchemeChange={setColorScheme} />
        <Paragraph>
          {followsSystem ? \`Følger systemet (\${colorScheme}).\` : \`Lagret valg: \${colorScheme}. Last siden på nytt — valget blir stående.\`}
        </Paragraph>
      </Page>;
  }
}`,...(N=(L=c.parameters)==null?void 0:L.docs)==null?void 0:N.source},description:{story:"With `useColorScheme` the page follows the system until the user picks the other scheme. That choice\nsurvives a reload; picking what the system shows clears it and the page follows the system again.",...(_=($=c.parameters)==null?void 0:$.docs)==null?void 0:_.description}}};export{S as AllStates,i as Preview,g as Sizes,d as Variants,c as WithHook,J as __namedExportsOrder,q as default};
