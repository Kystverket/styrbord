import{aD as e,j as r,r as d,ah as k,aE as l}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const{expect:u,userEvent:v,within:j}=__STORYBOOK_MODULE_TEST__,F={title:"Components/Form/ErrorSummary",component:e,tags:["autodocs","ds"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/error-summary/overview)"}}}},t=n=>r.jsxs(e,{...n,children:[r.jsx(e.Heading,{children:"For å gå videre må du rette opp følgende feil:"}),r.jsxs(e.List,{children:[r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#",children:"Fødselsdato kan ikke være etter år 2005"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#",children:"Telefonnummer kan kun inneholde siffer"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#",children:"E-post må være gyldig"})})]})]}),o=()=>r.jsxs(r.Fragment,{children:[r.jsx(l,{label:"Fornavn",id:"fornavn",error:"Fornavn må være minst 2 tegn"}),r.jsx(l,{label:"Telefon",id:"telefon",type:"tel",error:"Telefonnummer kan kun inneholde siffer"}),r.jsxs(e,{children:[r.jsx(e.Heading,{children:"For å gå videre må du rette opp følgende feil:"}),r.jsxs(e.List,{children:[r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#fornavn",children:"Fornavn må være minst 2 tegn"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#telefon",children:"Telefonnummer kan kun inneholde siffer"})})]})]})]});o.decorators=[n=>r.jsx("div",{style:{display:"grid",alignItems:"stretch",gap:"var(--ds-size-4)"},children:r.jsx(n,{})})];const m=()=>{const[n,a]=d.useState(!1),i=d.useRef(null);return d.useEffect(()=>{var s;n&&((s=i.current)==null||s.focus())},[n]),r.jsxs(r.Fragment,{children:[r.jsx("div",{style:{display:"grid",placeItems:"center",marginBottom:"var(--ds-size-4)"},children:r.jsx(k,{onClick:()=>a(!n),children:n?"Skjul":"Send inn skjema"})}),n&&r.jsxs(e,{"data-testid":"show-hide",ref:i,children:[r.jsx(e.Heading,{children:"For å gå videre må du rette opp følgende feil:"}),r.jsxs(e.List,{children:[r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#fornavn",children:"Fornavn må være minst 2 tegn"})}),r.jsx(e.Item,{children:r.jsx(e.Link,{href:"#telefon",children:"Telefonnummer kan kun inneholde siffer"})})]})]})]})};m.play=async n=>{const a=j(n.canvasElement),i=a.getByRole("button");await v.click(i);const s=a.getByTestId("show-hide");await u(s).toBeVisible(),await u(s).toHaveFocus()};t.__docgenInfo={description:"",methods:[],displayName:"Preview"};o.__docgenInfo={description:"",methods:[],displayName:"WithForm"};m.__docgenInfo={description:"",methods:[{name:"play",docblock:null,modifiers:["static"],params:[{name:"ctx",optional:!1,type:null}],returns:null}],displayName:"ShowHideReact"};const w=["Preview","WithForm","ShowHideReact"];var c,f,E;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`args => <ErrorSummary {...args}>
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
  </ErrorSummary>`,...(E=(f=t.parameters)==null?void 0:f.docs)==null?void 0:E.source}}};var h,y,S;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`() => <>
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
  </>`,...(S=(y=o.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var x,p,g;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`() => {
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
}`,...(g=(p=m.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};export{t as Preview,m as ShowHideReact,o as WithForm,w as __namedExportsOrder,F as default};
