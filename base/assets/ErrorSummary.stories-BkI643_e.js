var v=Object.defineProperty;var a=(n,o)=>v(n,"name",{value:o,configurable:!0});import{aD as e,j as r,r as l,ah as j,aE as u}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const{expect:c,userEvent:L,within:I}=__STORYBOOK_MODULE_TEST__,_={title:"Komponenter/Skjema/ErrorSummary",component:e,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/error-summary/overview)"}}}},i=a(n=>r.jsxs(e,{...n,children:[r.jsx(e.Heading,{children:"For å gå videre må du rette opp følgende feil:"}),r.jsxs(e.List,{children:[r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#",children:"Fødselsdato kan ikke være etter år 2005"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#",children:"Telefonnummer kan kun inneholde siffer"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#",children:"E-post må være gyldig"})})]})]}),"Preview"),m=a(()=>r.jsxs(r.Fragment,{children:[r.jsx(u,{label:"Fornavn",id:"fornavn",error:"Fornavn må være minst 2 tegn"}),r.jsx(u,{label:"Telefon",id:"telefon",type:"tel",error:"Telefonnummer kan kun inneholde siffer"}),r.jsxs(e,{children:[r.jsx(e.Heading,{children:"For å gå videre må du rette opp følgende feil:"}),r.jsxs(e.List,{children:[r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#fornavn",children:"Fornavn må være minst 2 tegn"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#telefon",children:"Telefonnummer kan kun inneholde siffer"})})]})]})]}),"WithForm");m.decorators=[n=>r.jsx("div",{style:{display:"grid",alignItems:"stretch",gap:"var(--ds-size-4)"},children:r.jsx(n,{})})];const s=a(()=>{const[n,o]=l.useState(!1),d=l.useRef(null);return l.useEffect(()=>{var t;n&&((t=d.current)==null||t.focus())},[n]),r.jsxs(r.Fragment,{children:[r.jsx("div",{style:{display:"grid",placeItems:"center",marginBottom:"var(--ds-size-4)"},children:r.jsx(j,{onClick:a(()=>o(!n),"onClick"),children:n?"Skjul":"Send inn skjema"})}),n&&r.jsxs(e,{"data-testid":"show-hide",ref:d,children:[r.jsx(e.Heading,{children:"For å gå videre må du rette opp følgende feil:"}),r.jsxs(e.List,{children:[r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#fornavn",children:"Fornavn må være minst 2 tegn"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#telefon",children:"Telefonnummer kan kun inneholde siffer"})})]})]})]})},"ShowHideReact");s.play=async n=>{const o=I(n.canvasElement),d=o.getByRole("button");await L.click(d);const t=o.getByTestId("show-hide");await c(t).toBeVisible(),await c(t).toHaveFocus()};i.__docgenInfo={description:"",methods:[],displayName:"Preview"};m.__docgenInfo={description:"",methods:[],displayName:"WithForm"};s.__docgenInfo={description:"",methods:[{name:"play",docblock:null,modifiers:["static"],params:[{name:"ctx",optional:!1,type:null}],returns:null}],displayName:"ShowHideReact"};const H=["Preview","WithForm","ShowHideReact"];var f,E,h;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`args => <ErrorSummary {...args}>
    <ErrorSummary.Heading>For å gå videre må du rette opp følgende feil:</ErrorSummary.Heading>
    <ErrorSummary.List>
      <ErrorSummary.Item>
        <ErrorSummary.Link href="#">Fødselsdato kan ikke være etter år 2005</ErrorSummary.Link>
      </ErrorSummary.Item>
      <ErrorSummary.Item>
        <ErrorSummary.Link href="#">Telefonnummer kan kun inneholde siffer</ErrorSummary.Link>
      </ErrorSummary.Item>
      <ErrorSummary.Item>
        <ErrorSummary.Link href="#">E-post må være gyldig</ErrorSummary.Link>
      </ErrorSummary.Item>
    </ErrorSummary.List>
  </ErrorSummary>`,...(h=(E=i.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};var y,S,x;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`() => <>
    <Textfield label="Fornavn" id="fornavn" error="Fornavn må være minst 2 tegn" />

    <Textfield label="Telefon" id="telefon" type="tel" error="Telefonnummer kan kun inneholde siffer" />

    <ErrorSummary>
      <ErrorSummary.Heading>For å gå videre må du rette opp følgende feil:</ErrorSummary.Heading>
      <ErrorSummary.List>
        <ErrorSummary.Item>
          <ErrorSummary.Link href="#fornavn">Fornavn må være minst 2 tegn</ErrorSummary.Link>
        </ErrorSummary.Item>
        <ErrorSummary.Item>
          <ErrorSummary.Link href="#telefon">Telefonnummer kan kun inneholde siffer</ErrorSummary.Link>
        </ErrorSummary.Item>
      </ErrorSummary.List>
    </ErrorSummary>
  </>`,...(x=(S=m.parameters)==null?void 0:S.docs)==null?void 0:x.source}}};var p,g,k;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`() => {
  const [show, setShow] = useState(false);
  const summaryRef = useRef<ComponentRef<typeof ErrorSummary>>(null);
  useEffect(() => {
    if (show) {
      summaryRef.current?.focus();
    }
  }, [show]);
  return <>
      <div style={{
      display: 'grid',
      placeItems: 'center',
      marginBottom: 'var(--ds-size-4)'
    }}>
        <Button onClick={() => setShow(!show)}>{show ? 'Skjul' : 'Send inn skjema'}</Button>
      </div>
      {show && <ErrorSummary data-testid="show-hide" ref={summaryRef}>
          <ErrorSummary.Heading>For å gå videre må du rette opp følgende feil:</ErrorSummary.Heading>
          <ErrorSummary.List>
            <ErrorSummary.Item>
              <ErrorSummary.Link href="#fornavn">Fornavn må være minst 2 tegn</ErrorSummary.Link>
            </ErrorSummary.Item>
            <ErrorSummary.Item>
              <ErrorSummary.Link href="#telefon">Telefonnummer kan kun inneholde siffer</ErrorSummary.Link>
            </ErrorSummary.Item>
          </ErrorSummary.List>
        </ErrorSummary>}
    </>;
}`,...(k=(g=s.parameters)==null?void 0:g.docs)==null?void 0:k.source}}};export{i as Preview,s as ShowHideReact,m as WithForm,H as __namedExportsOrder,_ as default};
