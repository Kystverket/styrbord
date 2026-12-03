import{r as l,c4 as t,j as r,P as u}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const S="styrbord-color-scheme",_="(prefers-color-scheme: dark)",p=new Set;let c;function F(e){return e==="light"||e==="dark"}function V(){try{const e=localStorage.getItem(S);return F(e)?e:"system"}catch{return"system"}}function I(){return window.matchMedia(_).matches?"dark":"light"}function M(){const e=c??V();return`${e}:${e==="system"?I():e}`}function H(){return"system:light"}function K(e){p.add(e);const o=window.matchMedia(_);o.addEventListener("change",e);const s=n=>{n.key===S&&(c=F(n.newValue)?n.newValue:"system",e())};return window.addEventListener("storage",s),()=>{p.delete(e),o.removeEventListener("change",e),window.removeEventListener("storage",s)}}function W(e){c=e===I()?"system":e;try{c==="system"?localStorage.removeItem(S):localStorage.setItem(S,c)}catch{}p.forEach(o=>o())}function Y(){const e=l.useSyncExternalStore(K,M,H),[o,s]=e.split(":"),n=o==="system";return l.useEffect(()=>{document.documentElement.setAttribute("data-color-scheme",n?"auto":s)},[n,s]),[s,W,n]}const G={title:"Components/Actions/ColorSchemeToggle",component:t,tags:["autodocs","kyv"],args:{colorScheme:"light",onColorSchemeChange:()=>{},variant:"mono","data-size":"md"},argTypes:{colorScheme:{control:!1},onColorSchemeChange:{control:!1},variant:{control:"inline-radio",options:["mono","color","icon"]},"data-size":{control:"inline-radio",options:["xs","sm","md","lg","xl"]}},parameters:{docs:{description:{component:'Rund knapp som bytter mellom lys og mørk modus. I lys modus står sola over havet; i mørk modus synker den bak horisonten og månen og tre stjerner kommer fram. Komponenten er kontrollert — bruk `useColorScheme`. Som standard følger siden systeminnstillingen (`data-color-scheme="auto"` på `<html>`). Velger brukeren noe annet enn systemet, lagres valget i `localStorage` (`styrbord-color-scheme`); velger de det systemet viser, slettes valget og siden følger systemet igjen. Tilgjengelig navn beskriver handlingen («Bytt til mørk modus») og bytter med tilstanden, så knappen har ikke `aria-pressed`. `mono` (standard) er et strekikon i `primary-base-default` som følger sidens fargemodus; `color` har himmel, hav og gul sol med faste farger; `icon` er bare en fylt lyspære (lys) eller måne (mørk) innenfor kanten, uten himmel og hav, laget for de små størrelsene (`xs`, `sm`) der scenen blir for detaljert. Animasjonen er den samme. Størrelse settes med `data-size`: `xs` ≈ 16 px, `sm` ≈ 24 px, `md` ≈ 32 px (standard), `lg` ≈ 48 px og `xl` ≈ 64 px.'}}}},C=()=>window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",m=({"data-color-scheme":e,children:o})=>r.jsx("div",{"data-color-scheme":e,style:{display:"flex",alignItems:"center",gap:"var(--ds-size-4)",padding:"var(--ds-size-6)",borderRadius:"var(--ds-border-radius-lg)",background:"var(--ds-color-neutral-background-default)",color:"var(--ds-color-neutral-text-default)"},children:o}),h={render:e=>{const[o,s]=l.useState(C);return r.jsxs(m,{"data-color-scheme":o,children:[r.jsx(t,{...e,colorScheme:o,onColorSchemeChange:s}),r.jsxs(u,{children:["Fargemodus: ",o]})]})}},i={render:()=>{const[e,o]=l.useState(C);return r.jsxs(m,{"data-color-scheme":e,children:[r.jsx(t,{colorScheme:e,onColorSchemeChange:o,variant:"mono"}),r.jsx(t,{colorScheme:e,onColorSchemeChange:o,variant:"color"}),r.jsx(t,{colorScheme:e,onColorSchemeChange:o,variant:"icon"})]})}},d={render:()=>{const[e,o]=l.useState(C),s=["xs","sm","md","lg","xl"];return r.jsx("div",{style:{display:"grid",gap:"var(--ds-size-4)"},children:["mono","color","icon"].map(n=>r.jsx(m,{"data-color-scheme":e,children:s.map(y=>r.jsx(t,{colorScheme:e,onColorSchemeChange:o,variant:n,"data-size":y},y))},n))})}},g={render:()=>{const e=()=>{};return r.jsx("div",{style:{display:"grid",gap:"var(--ds-size-4)"},children:["light","dark"].map(o=>r.jsxs(m,{"data-color-scheme":o,children:[r.jsx(t,{colorScheme:o,onColorSchemeChange:e,variant:"mono"}),r.jsx(t,{colorScheme:o,onColorSchemeChange:e,variant:"color"}),r.jsx(t,{colorScheme:o,onColorSchemeChange:e,variant:"icon"}),r.jsx(u,{children:o})]},o))})}},a={render:e=>{const[o,s,n]=Y();return r.jsxs(m,{"data-color-scheme":o,children:[r.jsx(t,{...e,colorScheme:o,onColorSchemeChange:s}),r.jsx(u,{children:n?`Følger systemet (${o}).`:`Lagret valg: ${o}. Last siden på nytt — valget blir stående.`})]})}},Q=["Preview","Variants","Sizes","AllStates","WithHook"];var v,k,f;h.parameters={...h.parameters,docs:{...(v=h.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: args => {
    const [colorScheme, setColorScheme] = useState<ColorScheme>(systemScheme); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    return <Page data-color-scheme={colorScheme}>
        <ColorSchemeToggle {...args} colorScheme={colorScheme} onColorSchemeChange={setColorScheme} />
        <Paragraph>Fargemodus: {colorScheme}</Paragraph>
      </Page>;
  }
}`,...(f=(k=h.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};var x,j,b;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => {
    const [colorScheme, setColorScheme] = useState<ColorScheme>(systemScheme); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    return <Page data-color-scheme={colorScheme}>
        <ColorSchemeToggle colorScheme={colorScheme} onColorSchemeChange={setColorScheme} variant="mono" />
        <ColorSchemeToggle colorScheme={colorScheme} onColorSchemeChange={setColorScheme} variant="color" />
        <ColorSchemeToggle colorScheme={colorScheme} onColorSchemeChange={setColorScheme} variant="icon" />
      </Page>;
  }
}`,...(b=(j=i.parameters)==null?void 0:j.docs)==null?void 0:b.source}}};var w,P,z;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(z=(P=d.parameters)==null?void 0:P.docs)==null?void 0:z.source}}};var E,R,T;g.parameters={...g.parameters,docs:{...(E=g.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(T=(R=g.parameters)==null?void 0:R.docs)==null?void 0:T.source}}};var O,A,L,N,$;a.parameters={...a.parameters,docs:{...(O=a.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: args => {
    const [colorScheme, setColorScheme, followsSystem] = useColorScheme(); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    return <Page data-color-scheme={colorScheme}>
        <ColorSchemeToggle {...args} colorScheme={colorScheme} onColorSchemeChange={setColorScheme} />
        <Paragraph>
          {followsSystem ? \`Følger systemet (\${colorScheme}).\` : \`Lagret valg: \${colorScheme}. Last siden på nytt — valget blir stående.\`}
        </Paragraph>
      </Page>;
  }
}`,...(L=(A=a.parameters)==null?void 0:A.docs)==null?void 0:L.source},description:{story:"With `useColorScheme` the page follows the system until the user picks the other scheme. That choice\nsurvives a reload; picking what the system shows clears it and the page follows the system again.",...($=(N=a.parameters)==null?void 0:N.docs)==null?void 0:$.description}}};export{g as AllStates,h as Preview,d as Sizes,i as Variants,a as WithHook,Q as __namedExportsOrder,G as default};
