var ne=Object.defineProperty;var n=(r,a)=>ne(r,"name",{value:a,configurable:!0});import{S as te,aT as y,j as e,r as o,d as u,ay as j,ah as k,I as C,aU as oe,aM as ae,aK as Z,aN as se}from"./iframe-DwzMgrHu.js";import{a as le}from"./atlas 1-DK2KYHpu.js";import"./preload-helper-WZGGo0DI.js";const pe={title:"Komponenter/Skjema/RichTextArea/RichTextArea",component:y,decorators:[r=>e.jsx(Z.Provider,{value:{deriveFileInfosFromStorageIds:ee},children:e.jsx(r,{})}),te],tags:["autodocs","kyv","beta"]},l={value:"",onChange:n(()=>{},"onChange"),rows:"md",label:"Rikt tekstfelt",description:"Dette er et tekstfelt som støtter rik tekstformatering.",optional:"Valgfritt"},ee=n(async()=>new Promise(r=>{setTimeout(()=>{r([{storageId:"image://86062b3c-ebc8-48d0-9d08-8c282f5d8c69",previewUri:le}])},1e3)}),"deriveFileInfosFromStorageIds"),ie=n(async()=>new Promise(r=>{setTimeout(()=>{r({storageId:se(),success:!0})},1500)}),"uploadFile"),de=n(async()=>new Promise(r=>{setTimeout(()=>{r()},1e3)}),"deleteFile"),m=n(r=>{const a=n(()=>{const[i,d]=o.useState(r.value??"");return e.jsx(y,{...r,value:i,onChange:n(c=>{d(c),console.log("RichTextArea markdown:",c),r.onChange(c)},"onChange")})},"InteractiveStory");return e.jsx(a,{})},"renderInteractive"),h={args:l,render:m},f={args:{...l,disabled:!0,value:"Skrivebeskyttet innhold"},render:m},v={args:{...l,label:"Rikt tekstfelt med kode",description:"Viser at editoren kan laste markdown med inline-kode og kodeblokker.",value:"Inline-kode: `const answer = 42;`\n\n```ts\nconst greet = (name: string) => `Hei, ${name}`;\n```"},render:m},b={args:{...l,label:"Rikt tekstfelt uten overskrifter og lenker",description:"Overskrifter i verdien lastes som avsnitt, og lenker som teksten sin.",allowHeading:!1,allowLink:!1,value:`## Overskrift

Les mer på [Kystverkets nettsider](https://www.kystverket.no).`},render:m},R={args:{...l,error:"Du må fylle ut dette feltet."},render:m},x={parameters:{docs:{description:{story:"Med `maxLength` stopper editoren ved grensen, som `TextArea`: skriving stopper, og innliming blir kuttet til det som får plass. En teller under feltet viser hvor mange tegn som er igjen. Grensen gjelder markdown-verdien som sendes til `onChange`, så formatering, lenker og bilder bruker også tegn. Da kan samme grense brukes i API-et og databasen."}}},args:{...l,maxLength:200,value:`Dette er **fet** tekst og en [lenke](https://www.kystverket.no).

Andre avsnitt.`},render:m},S={parameters:{docs:{source:{type:"code"}}},args:{...l,label:"Rikt tekstfelt med bottomToolbar",description:"Et eksempel på hvordan bottomToolbar kan brukes i richTextArea"},render:n(r=>{const[a,i]=o.useState(r.value??""),[d,c]=o.useState(!1),p=o.useRef(new Set),[w,t]=o.useState(!0);return o.useEffect(()=>()=>{p.current.forEach(s=>URL.revokeObjectURL(s))},[]),e.jsx(y,{showToolbar:w,...r,value:a,onChange:n(s=>{i(s),r.onChange(s)},"onChange"),bottomToolbar:e.jsxs(u,{gap:3,px:2,children:[e.jsxs(u,{horizontal:!0,px:1,gap:2,children:[e.jsx(j.Removable,{"data-color":"primary/subtle",children:"@Admin Etternavn"}),e.jsx(j.Removable,{"data-color":"primary/subtle",children:"@Saksbehandler Etternavn"})]}),e.jsxs(u,{align:"center",justify:"between",pb:3,horizontal:!0,children:[e.jsxs(u,{horizontal:!0,children:[e.jsxs(u,{horizontal:!0,gap:1,pr:1,children:[e.jsx(k,{onClick:n(()=>t(s=>!s),"onClick"),variant:"ghost",title:"Toggle toolbar",size:"sm",color:"neutral",icon:!0,children:e.jsx(C,{material:"match_case",size:"lg"})}),e.jsx(k,{title:"Add tag",variant:"ghost",size:"sm",color:"neutral",icon:!0,popoverTarget:"addTag",children:e.jsx(C,{material:"alternate_email"})}),e.jsx(oe,{id:"addTag",popover:"manual",children:"Example"})]}),e.jsx("div",{style:{width:"1px",backgroundColor:"var(--ds-color-neutral-surface-hover)",marginBlock:"6px"}}),e.jsx(u,{horizontal:!0,align:"center",pl:3,children:e.jsx(j.Checkbox,{"data-color":"neutral",checked:d,onChange:n(()=>c(!d),"onChange"),children:"Marker som konklusjon"})})]}),e.jsxs(u,{horizontal:!0,gap:4,children:[e.jsx(k,{size:"sm",color:"neutral",variant:"ghost",onClick:n(()=>{alert("Avbryt")},"onClick"),children:"Avbryt"}),e.jsx(k,{size:"sm",variant:"filled",onClick:n(()=>{alert("Lagre")},"onClick"),children:"Lagre"})]})]})]})})},"render")},g={parameters:{docs:{source:{type:"code"}}},args:{...l,value:`
Bilde av Atlas
![Bilde_av_atlas.png](image://86062b3c-ebc8-48d0-9d08-8c282f5d8c69)`,label:"Rikt tekstfelt med bildereferanse",description:"Last opp et bilde — markdownutdata vil inneholde en stabil referanse til bildet.",onImageUpload:n(async r=>{const a=URL.createObjectURL(r),i=`image://${crypto.randomUUID()}`;return{src:a,ref:i,alt:r.name}},"onImageUpload"),onImageRemove:n(async r=>{alert("Removed image "+r)},"onImageRemove")},render:n(r=>{const[a,i]=o.useState(r.value??""),[d,c]=o.useState(""),p=o.useRef(new Set);o.useEffect(()=>()=>{p.current.forEach(t=>URL.revokeObjectURL(t))},[]);const w=n(async t=>{const s=URL.createObjectURL(t);p.current.add(s);const re=`image://${crypto.randomUUID()}`;return{src:s,ref:re,alt:t.name}},"handleImageUpload");return e.jsx(ae.Provider,{value:{uploadFile:ie,deleteFile:de},children:e.jsxs(Z.Provider,{value:{deriveFileInfosFromStorageIds:ee},children:[e.jsx(y,{...r,onImageUpload:w,value:a,onChange:n(t=>{i(t),c(t),r.onChange(t)},"onChange")}),d&&e.jsxs("div",{style:{marginTop:"12px"},children:[e.jsx("p",{style:{marginBottom:"0.25rem",fontWeight:"bold",fontSize:"0.875rem"},children:"Markdown sendt til onChange:"}),e.jsx("pre",{style:{background:"#f4f4f4",border:"1px solid #ddd",borderRadius:"4px",padding:"0.75rem",fontSize:"0.8rem",whiteSpace:"pre-wrap",wordBreak:"break-all"},children:d})]})]})})},"render")},ke=["Default","Disabled","WithCodeFormatting","WithoutHeadingsAndLinks","WithError","WithMaxLength","WithBottomToolbar","WithImageRef"];var A,U,I;h.parameters={...h.parameters,docs:{...(A=h.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: defaultArgs,
  render: renderInteractive
}`,...(I=(U=h.parameters)==null?void 0:U.docs)==null?void 0:I.source}}};var T,L,O;f.parameters={...f.parameters,docs:{...(T=f.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    disabled: true,
    value: 'Skrivebeskyttet innhold'
  },
  render: renderInteractive
}`,...(O=(L=f.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};var E,z,D;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:"{\n  args: {\n    ...defaultArgs,\n    label: 'Rikt tekstfelt med kode',\n    description: 'Viser at editoren kan laste markdown med inline-kode og kodeblokker.',\n    value: `Inline-kode: \\`const answer = 42;\\`\n\n\\`\\`\\`ts\nconst greet = (name: string) => \\`Hei, \\${name}\\`;\n\\`\\`\\``\n  },\n  render: renderInteractive\n}",...(D=(z=v.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var M,B,F;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    label: 'Rikt tekstfelt uten overskrifter og lenker',
    description: 'Overskrifter i verdien lastes som avsnitt, og lenker som teksten sin.',
    allowHeading: false,
    allowLink: false,
    value: \`## Overskrift

Les mer på [Kystverkets nettsider](https://www.kystverket.no).\`
  },
  render: renderInteractive
}`,...(F=(B=b.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var N,P,W;R.parameters={...R.parameters,docs:{...(N=R.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    error: 'Du må fylle ut dette feltet.'
  },
  render: renderInteractive
}`,...(W=(P=R.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var V,_,H;x.parameters={...x.parameters,docs:{...(V=x.parameters)==null?void 0:V.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Med \`maxLength\` stopper editoren ved grensen, som \`TextArea\`: skriving stopper, og innliming blir kuttet til det som får plass. En teller under feltet viser hvor mange tegn som er igjen. Grensen gjelder markdown-verdien som sendes til \`onChange\`, så formatering, lenker og bilder bruker også tegn. Da kan samme grense brukes i API-et og databasen.'
      }
    }
  },
  args: {
    ...defaultArgs,
    maxLength: 200,
    value: 'Dette er **fet** tekst og en [lenke](https://www.kystverket.no).\\n\\nAndre avsnitt.'
  },
  render: renderInteractive
}`,...(H=(_=x.parameters)==null?void 0:_.docs)==null?void 0:H.source}}};var $,K,G;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        // Prevent Storybook from pretty-printing runtime-heavy render output for this interactive story.
        type: 'code'
      }
    }
  },
  args: {
    ...defaultArgs,
    label: 'Rikt tekstfelt med bottomToolbar',
    description: 'Et eksempel på hvordan bottomToolbar kan brukes i richTextArea'
  },
  render: args => {
    const [value, setValue] = useState(args.value ?? ''); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    const [isMarkedAsConclusion, setIsMarkedAsConclusion] = useState(false); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    const objectUrlsRef = useRef<Set<string>>(new Set()); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    const [isToolbarShown, setIsToolbarShown] = useState<boolean>(true); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her

    useEffect(() => {
      return () => {
        // Cleanup: revoke all object URLs on unmount
        objectUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
      };
    }, []);
    return <RichTextArea showToolbar={isToolbarShown} {...args} value={value} onChange={nextMarkdown => {
      setValue(nextMarkdown);
      args.onChange(nextMarkdown);
    }} bottomToolbar={<Surface gap={3} px={2}>
            <Surface horizontal px={1} gap={2}>
              <Chip.Removable data-color="primary/subtle">@Admin Etternavn</Chip.Removable>
              <Chip.Removable data-color="primary/subtle">@Saksbehandler Etternavn</Chip.Removable>
            </Surface>

            <Surface align="center" justify="between" pb={3} horizontal>
              <Surface horizontal>
                <Surface horizontal gap={1} pr={1}>
                  <Button onClick={() => setIsToolbarShown(prev => !prev)} variant="ghost" title="Toggle toolbar" size="sm" color="neutral" icon>
                    <Icon material="match_case" size="lg" />
                  </Button>
                  <Button title="Add tag" variant="ghost" size="sm" color="neutral" icon popoverTarget="addTag">
                    <Icon material="alternate_email" />
                  </Button>
                  <Dropdown id="addTag" popover="manual">
                    Example
                  </Dropdown>
                </Surface>
                <div style={{
            width: '1px',
            backgroundColor: 'var(--ds-color-neutral-surface-hover)',
            marginBlock: '6px'
          }} />
                <Surface horizontal align="center" pl={3}>
                  <Chip.Checkbox data-color="neutral" checked={isMarkedAsConclusion} onChange={() => setIsMarkedAsConclusion(!isMarkedAsConclusion)}>
                    Marker som konklusjon
                  </Chip.Checkbox>
                </Surface>
              </Surface>
              <Surface horizontal gap={4}>
                <Button size="sm" color="neutral" variant="ghost" onClick={() => {
            alert('Avbryt');
          }}>
                  Avbryt
                </Button>
                <Button size="sm" variant="filled" onClick={() => {
            alert('Lagre');
          }}>
                  Lagre
                </Button>
              </Surface>
            </Surface>
          </Surface>} />;
  }
}`,...(G=(K=S.parameters)==null?void 0:K.docs)==null?void 0:G.source}}};var q,J,Q,X,Y;g.parameters={...g.parameters,docs:{...(q=g.parameters)==null?void 0:q.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        // Prevent Storybook from pretty-printing runtime-heavy render output for this interactive story.
        type: 'code'
      }
    }
  },
  args: {
    ...defaultArgs,
    value: \`
Bilde av Atlas
![Bilde_av_atlas.png](image://86062b3c-ebc8-48d0-9d08-8c282f5d8c69)\`,
    label: 'Rikt tekstfelt med bildereferanse',
    description: 'Last opp et bilde — markdownutdata vil inneholde en stabil referanse til bildet.',
    onImageUpload: async file => {
      const src = URL.createObjectURL(file);
      // Simulate a stable blob reference that would be generated server-side
      const ref = \`image://\${crypto.randomUUID()}\`;
      return {
        src,
        ref,
        alt: file.name
      };
    },
    onImageRemove: async (ref: string) => {
      alert('Removed image ' + ref);
    }
  },
  render: args => {
    const [value, setValue] = useState(args.value ?? ''); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    const [markdownOutput, setMarkdownOutput] = useState(''); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
    const objectUrlsRef = useRef<Set<string>>(new Set()); // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her

    useEffect(() => {
      // NOSONAR - Storybook render fungerer som en React-komponent, hooks er gyldige her
      return () => {
        // Cleanup: revoke all object URLs on unmount
        objectUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
      };
    }, []);
    const handleImageUpload = async (file: File) => {
      const src = URL.createObjectURL(file);
      objectUrlsRef.current.add(src);
      const ref = \`image://\${crypto.randomUUID()}\`;
      return {
        src,
        ref,
        alt: file.name
      };
    };
    return <FileUploaderContext.Provider value={{
      uploadFile,
      deleteFile
    }}>
        <FileRetrieverContext.Provider value={{
        deriveFileInfosFromStorageIds
      }}>
          <RichTextArea {...args} onImageUpload={handleImageUpload} value={value} onChange={nextMarkdown => {
          setValue(nextMarkdown);
          setMarkdownOutput(nextMarkdown);
          args.onChange(nextMarkdown);
        }} />
          {markdownOutput && <div style={{
          marginTop: '12px'
        }}>
              <p style={{
            marginBottom: '0.25rem',
            fontWeight: 'bold',
            fontSize: '0.875rem'
          }}>
                Markdown sendt til onChange:
              </p>
              <pre style={{
            background: '#f4f4f4',
            border: '1px solid #ddd',
            borderRadius: '4px',
            padding: '0.75rem',
            fontSize: '0.8rem',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all'
          }}>
                {markdownOutput}
              </pre>
            </div>}
        </FileRetrieverContext.Provider>
      </FileUploaderContext.Provider>;
  }
}`,...(Q=(J=g.parameters)==null?void 0:J.docs)==null?void 0:Q.source},description:{story:"Demonstrates stable image references in markdown.\n\n`onImageUpload` returns both:\n- `src` — a data URL used by the editor to display the image immediately\n- `ref` — a stable opaque ID (e.g. Azure blob path / UUID) stored in the markdown instead of the SAS URL.\n\n`onImageRemove` is called with the stable ref when an image is removed from the editor,\nso a backend can delete the persisted image resource.\n\nThe `onChange` output will contain `![alt](image://uuid-...)` rather than the raw data URL,\nand a `MarkdownToReact` resolver can map that ref to a displayable URL.",...(Y=(X=g.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};export{h as Default,f as Disabled,S as WithBottomToolbar,v as WithCodeFormatting,R as WithError,g as WithImageRef,x as WithMaxLength,b as WithoutHeadingsAndLinks,ke as __namedExportsOrder,pe as default};
