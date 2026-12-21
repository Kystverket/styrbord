var te=Object.defineProperty;var i=(n,a)=>te(n,"name",{value:a,configurable:!0});import{bb as s,r,j as e,ai as t,H as d,P as l,aF as re,aG as le,aH as de,bc as g,d as ce}from"./iframe-BInDKnrr.js";import"./preload-helper-WZGGo0DI.js";const{expect:b,userEvent:se,within:R}=__STORYBOOK_MODULE_TEST__,fe={title:"Komponenter/Dialoger og popovere/Dialog",component:s,tags:["autodocs","ds"],parameters:{layout:"fullscreen",customStyles:{display:"grid",alignItems:"start",justifyItems:"center",story:{boxSizing:"border-box",height:"100cqh",width:"100cqw"}},chromatic:{disableSnapshot:!1,modes:{mobile:{viewport:{height:600}},desktop:{viewport:{height:1080}}}},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/dialog/overview)"}}},play:i(async n=>{const a=R(n.canvasElement),o=a.getByRole("button");await se.click(o);const m=a.getByRole("dialog");await new Promise(c=>{m.addEventListener("animationend",()=>{c()})}),await b(m).toBeInTheDocument(),await b(m).toHaveAttribute("open")},"play")},f=i(n=>{const a=r.useId();return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:a,"data-color":n["data-color"],"data-size":n["data-size"],children:"Open Dialog"}),e.jsxs(s,{...n,id:a,children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog header"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),e.jsx(l,{"data-size":"sm",children:"Dialog footer"})]})]})},"Preview"),D=i(n=>{const a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:i(()=>{var o;return(o=a.current)==null?void 0:o.showModal()},"onClick"),children:"Open Dialog with ref"}),e.jsxs(s,{...n,ref:a,children:[e.jsx(l,{"data-size":"sm",children:"Dialog subtittel"}),e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog header"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),"Dialog footer"]})]})},"WithRef"),v=i(n=>{const[a,o]=r.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:i(()=>o(m=>!m),"onClick"),children:"Open Dialog with prop"}),e.jsxs(s,{...n,open:a,onClose:i(()=>o(!1),"onClose"),children:[e.jsx(l,{"data-size":"sm",children:"Dialog subtittel"}),e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog header"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),"Dialog footer"]})]})},"DialogWithOpenProp"),x=i(()=>{const n=r.useId(),a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,ref:a,closedby:"any",children:[e.jsxs(d,{children:["Dialog med ",e.jsx("code",{children:'closedby="any"'})," og en veldig lang tittel"]}),e.jsx(l,{children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),e.jsx(l,{"data-size":"sm",children:"Dialog footer"})]})]})},"BackdropClosedbyAny"),B=i(()=>{const n=r.useId();return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,children:[e.jsxs(s.Block,{children:[e.jsx(l,{"data-size":"sm",children:"Her er det også divider"}),e.jsx(d,{children:"Vi kan legge divider under header"})]}),e.jsxs(s.Block,{children:[e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sodales eros justo. Aenean non mi ipsum. Cras viverra elit nec vulputate mattis. Nunc placerat euismod pulvinar. Sed nec fringilla nulla, sit amet ultricies ante. Morbi egestas venenatis massa, eu interdum leo rutrum eu. Nulla varius, mi ac feugiat lacinia, magna eros ullamcorper arcu, vel tincidunt erat leo nec tortor. Sed ut dui arcu. Morbi commodo ipsum hendrerit est imperdiet imperdiet. Etiam sed maximus nisi. Quisque posuere posuere orci, non egestas risus facilisis a. Vivamus non tempus felis, in maximus lorem. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos."}),e.jsx(l,{children:"Etiam nec tincidunt est. Integer semper sodales efficitur. Pellentesque pellentesque varius leo id congue. Integer lacinia porttitor massa id euismod. Maecenas porta, magna nec interdum eleifend, risus magna condimentum neque, a gravida nisl risus a elit. Donec accumsan metus et lectus placerat varius. Donec tristique odio arcu. Donec cursus leo a dui auctor pulvinar. Sed in elit urna. Nunc vitae magna sed nibh elementum dignissim et ut massa."})]}),e.jsx(s.Block,{children:"Og over footer"})]})]})},"WithHeaderAndFooter"),j=i(()=>{const n=r.useId(),a=r.useRef(null),[o,m]=r.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,ref:a,onClose:i(()=>m(""),"onClose"),closedby:"any",children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog med skjema"}),e.jsx(re,{autofocus:"true",label:"Navn",value:o,onChange:i(c=>m(c.target.value),"onChange")}),e.jsxs("div",{style:{display:"flex",gap:"var(--ds-size-4)",marginTop:"var(--ds-size-4)"},children:[e.jsx(t,{onClick:i(()=>{var c;window.alert(`Du har sendt inn skjema med navn: ${o}`),(c=a.current)==null||c.close()},"onClick"),children:"Send inn skjema"}),e.jsx(t,{variant:"outline",onClick:i(()=>{var c;return(c=a.current)==null?void 0:c.close()},"onClick"),children:"Avbryt"})]})]})]})},"DialogWithForm"),y=i(()=>{const n=r.useId();return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,style:{maxWidth:1200},children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog med en veldig lang bredde"}),e.jsx(l,{children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."})]})]})},"DialogWithMaxWidth"),me=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"],p=i(()=>{const n=r.useId(),a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,style:{overflow:"visible"},ref:a,children:[e.jsx(s.Block,{children:e.jsx(d,{children:"Dialog med suggestion"})}),e.jsx(s.Block,{children:e.jsxs(le,{children:[e.jsx(de,{children:"Velg en destinasjon"}),e.jsxs(g,{children:[e.jsx(g.Input,{}),e.jsx(g.Clear,{}),e.jsxs(g.List,{children:[e.jsx(g.Empty,{children:"Tomt"}),me.map(o=>e.jsxs(g.Option,{value:o,children:[o,e.jsx("div",{children:"Kommune"})]},o))]})]})]})}),e.jsx(s.Block,{children:e.jsx(t,{variant:"outline",onClick:i(()=>{var o;return(o=a.current)==null?void 0:o.close()},"onClick"),children:"Avbryt"})})]})]})},"DialogWithSuggestion");p.parameters={a11y:{config:{rules:[{id:"aria-allowed-role",enabled:!1}]}}};const h=i(()=>{const n=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:i(()=>{var a;return(a=n.current)==null?void 0:a.show()},"onClick"),children:"Open Dialog"}),e.jsxs(s,{ref:n,modal:!1,children:[e.jsx(d,{children:"Non-modal dialog"}),e.jsx(l,{children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."})]})]})},"DialogNonModal");h.parameters={customStyles:{padding:"var(--ds-size-18)"}};const k=i(()=>{const n=r.useRef(null),a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:"OuterDialog",children:"Open Outer Dialog"}),e.jsxs(s,{id:"OuterDialog",ref:n,onClose:i(()=>{var o;(o=n.current)==null||o.close()},"onClose"),children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Outer dialog"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-4)"},children:"This is the outer dialog. You can open another dialog from here."}),e.jsxs(ce,{horizontal:!0,gap:2,children:[e.jsx(t,{variant:"filled",onClick:i(()=>{var o;return(o=a.current)==null?void 0:o.showModal()},"onClick"),children:"Open Inner Dialog"}),e.jsx(t,{command:"close",commandFor:"OuterDialog",children:"Close"})]}),e.jsxs(s,{id:"InnerDialog",ref:a,onClose:i(()=>{var o;(o=a.current)==null||o.close()},"onClose"),children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Inner dialog"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-4)"},children:"This dialog was opened from within the outer dialog."}),e.jsx(t,{variant:"outline",command:"close",commandFor:"InnerDialog",children:"Close"})]})]})]})},"NestedDialogs"),ue={"nb-NO":"Lukk dialogvindu","nn-NO":"Lukk dialogvindauge","en-US":"Close dialog"},u=i(()=>{const n=r.useId();return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Åpne dialog"}),e.jsxs(s,{id:n,children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Lukkeknappen følger språket"}),e.jsx(l,{children:"Bytt språk i verktøylinjen. Skjermlesere leser «Lukk dialogvindu» på bokmål, «Lukk dialogvindauge» på nynorsk og «Close dialog» på engelsk."})]})]})},"CloseButtonName");u.storyName="Navn på lukkeknappen";u.play=async({canvasElement:n,globals:a})=>{const o=R(n);await se.click(o.getByRole("button",{name:"Åpne dialog"}));const m=o.getByRole("dialog"),c=ue[a.locale??"nb-NO"];await b(R(m).getByRole("button",{name:c})).toBeInTheDocument()};f.__docgenInfo={description:"",methods:[],displayName:"Preview"};D.__docgenInfo={description:"",methods:[],displayName:"WithRef"};v.__docgenInfo={description:"",methods:[],displayName:"DialogWithOpenProp"};x.__docgenInfo={description:"",methods:[],displayName:"BackdropClosedbyAny"};B.__docgenInfo={description:"",methods:[],displayName:"WithHeaderAndFooter"};j.__docgenInfo={description:"",methods:[],displayName:"DialogWithForm"};y.__docgenInfo={description:"",methods:[],displayName:"DialogWithMaxWidth"};p.__docgenInfo={description:"",methods:[],displayName:"DialogWithSuggestion"};h.__docgenInfo={description:"",methods:[],displayName:"DialogNonModal"};k.__docgenInfo={description:"",methods:[],displayName:"NestedDialogs"};u.__docgenInfo={description:"",methods:[{name:"play",docblock:null,modifiers:["static"],params:[{name:"{ canvasElement, globals }",optional:!1,type:null}],returns:null}],displayName:"CloseButtonName"};const De=["Preview","WithRef","DialogWithOpenProp","BackdropClosedbyAny","WithHeaderAndFooter","DialogWithForm","DialogWithMaxWidth","DialogWithSuggestion","DialogNonModal","NestedDialogs","CloseButtonName"];var w,O,S;f.parameters={...f.parameters,docs:{...(w=f.parameters)==null?void 0:w.docs,source:{originalSource:`args => {
  const id = useId();
  return <>
      <Button command="show-modal" commandfor={id} data-color={args['data-color']} data-size={args['data-size']}>
        Open Dialog
      </Button>
      <Dialog {...args} id={id}>
        <Heading style={{
        marginBottom: 'var(--ds-size-2)'
      }}>Dialog header</Heading>
        <Paragraph style={{
        marginBottom: 'var(--ds-size-2)'
      }}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio
          ducimus sunt et.
        </Paragraph>
        <Paragraph data-size="sm">Dialog footer</Paragraph>
      </Dialog>
    </>;
}`,...(S=(O=f.parameters)==null?void 0:O.docs)==null?void 0:S.source}}};var z,C,I;D.parameters={...D.parameters,docs:{...(z=D.parameters)==null?void 0:z.docs,source:{originalSource:`args => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return <>
      <Button onClick={() => dialogRef.current?.showModal()}>Open Dialog with ref</Button>
      <Dialog {...args} ref={dialogRef}>
        <Paragraph data-size="sm">Dialog subtittel</Paragraph>
        <Heading style={{
        marginBottom: 'var(--ds-size-2)'
      }}>Dialog header</Heading>
        <Paragraph style={{
        marginBottom: 'var(--ds-size-2)'
      }}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio
          ducimus sunt et.
        </Paragraph>
        Dialog footer
      </Dialog>
    </>;
}`,...(I=(C=D.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var P,L,H;v.parameters={...v.parameters,docs:{...(P=v.parameters)==null?void 0:P.docs,source:{originalSource:`args => {
  const [open, setOpen] = useState(false);
  return <>
      <Button onClick={() => setOpen(prev => !prev)}>Open Dialog with prop</Button>
      <Dialog {...args} open={open} onClose={() => setOpen(false)}>
        <Paragraph data-size="sm">Dialog subtittel</Paragraph>
        <Heading style={{
        marginBottom: 'var(--ds-size-2)'
      }}>Dialog header</Heading>
        <Paragraph style={{
        marginBottom: 'var(--ds-size-2)'
      }}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio
          ducimus sunt et.
        </Paragraph>
        Dialog footer
      </Dialog>
    </>;
}`,...(H=(L=v.parameters)==null?void 0:L.docs)==null?void 0:H.source}}};var N,E,_;x.parameters={...x.parameters,docs:{...(N=x.parameters)==null?void 0:N.docs,source:{originalSource:`() => {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  return <>
      <Button command="show-modal" commandfor={id}>
        Open Dialog
      </Button>
      <Dialog id={id} ref={dialogRef} closedby="any">
        <Heading>
          Dialog med <code>closedby="any"</code> og en veldig lang tittel
        </Heading>
        <Paragraph>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio
          ducimus sunt et.
        </Paragraph>
        <Paragraph data-size="sm">Dialog footer</Paragraph>
      </Dialog>
    </>;
}`,...(_=(E=x.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var q,F,M;B.parameters={...B.parameters,docs:{...(q=B.parameters)==null?void 0:q.docs,source:{originalSource:`() => {
  const id = useId();
  return <>
      <Button command="show-modal" commandfor={id}>
        Open Dialog
      </Button>
      <Dialog id={id}>
        <Dialog.Block>
          <Paragraph data-size="sm">Her er det også divider</Paragraph>
          <Heading>Vi kan legge divider under header</Heading>
        </Dialog.Block>
        <Dialog.Block>
          <Paragraph style={{
          marginBottom: 'var(--ds-size-2)'
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sodales eros justo. Aenean non mi ipsum.
            Cras viverra elit nec vulputate mattis. Nunc placerat euismod pulvinar. Sed nec fringilla nulla, sit amet
            ultricies ante. Morbi egestas venenatis massa, eu interdum leo rutrum eu. Nulla varius, mi ac feugiat
            lacinia, magna eros ullamcorper arcu, vel tincidunt erat leo nec tortor. Sed ut dui arcu. Morbi commodo
            ipsum hendrerit est imperdiet imperdiet. Etiam sed maximus nisi. Quisque posuere posuere orci, non egestas
            risus facilisis a. Vivamus non tempus felis, in maximus lorem. Class aptent taciti sociosqu ad litora
            torquent per conubia nostra, per inceptos himenaeos.
          </Paragraph>
          <Paragraph>
            Etiam nec tincidunt est. Integer semper sodales efficitur. Pellentesque pellentesque varius leo id congue.
            Integer lacinia porttitor massa id euismod. Maecenas porta, magna nec interdum eleifend, risus magna
            condimentum neque, a gravida nisl risus a elit. Donec accumsan metus et lectus placerat varius. Donec
            tristique odio arcu. Donec cursus leo a dui auctor pulvinar. Sed in elit urna. Nunc vitae magna sed nibh
            elementum dignissim et ut massa.
          </Paragraph>
        </Dialog.Block>
        <Dialog.Block>Og over footer</Dialog.Block>
      </Dialog>
    </>;
}`,...(M=(F=B.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var T,W,A;j.parameters={...j.parameters,docs:{...(T=j.parameters)==null?void 0:T.docs,source:{originalSource:`() => {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [input, setInput] = useState('');
  return <>
      <Button command="show-modal" commandfor={id}>
        Open Dialog
      </Button>
      <Dialog id={id} ref={dialogRef} onClose={() => setInput('')} closedby="any">
        <Heading style={{
        marginBottom: 'var(--ds-size-2)'
      }}>Dialog med skjema</Heading>
        <Textfield
      // @ts-expect-error We want the native "autofocus" and Reacts onMount smartness (see https://react.dev/reference/react-dom/components/input#input)
      autofocus="true" label="Navn" value={input} onChange={e => setInput(e.target.value)} />
        <div style={{
        display: 'flex',
        gap: 'var(--ds-size-4)',
        marginTop: 'var(--ds-size-4)'
      }}>
          <Button onClick={() => {
          window.alert(\`Du har sendt inn skjema med navn: \${input}\`);
          dialogRef.current?.close();
        }}>
            Send inn skjema
          </Button>
          <Button variant="outline" onClick={() => dialogRef.current?.close()}>
            Avbryt
          </Button>
        </div>
      </Dialog>
    </>;
}`,...(A=(W=j.parameters)==null?void 0:W.docs)==null?void 0:A.source}}};var V,K,Y;y.parameters={...y.parameters,docs:{...(V=y.parameters)==null?void 0:V.docs,source:{originalSource:`() => {
  const id = useId();
  return <>
      <Button command="show-modal" commandfor={id}>
        Open Dialog
      </Button>
      <Dialog id={id} style={{
      maxWidth: 1200
    }}>
        <Heading style={{
        marginBottom: 'var(--ds-size-2)'
      }}>Dialog med en veldig lang bredde</Heading>
        <Paragraph>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio
          ducimus sunt et.
        </Paragraph>
      </Dialog>
    </>;
}`,...(Y=(K=y.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var Q,U,$;p.parameters={...p.parameters,docs:{...(Q=p.parameters)==null?void 0:Q.docs,source:{originalSource:`() => {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  return <>
      <Button command="show-modal" commandfor={id}>
        Open Dialog
      </Button>
      <Dialog id={id} style={{
      overflow: 'visible'
    }} ref={dialogRef}>
        <Dialog.Block>
          <Heading>Dialog med suggestion</Heading>
        </Dialog.Block>
        <Dialog.Block>
          <Field>
            <Label>Velg en destinasjon</Label>
            <Suggestion>
              <Suggestion.Input />
              <Suggestion.Clear />
              <Suggestion.List>
                <Suggestion.Empty>Tomt</Suggestion.Empty>
                {DATA_PLACES.map(place => <Suggestion.Option key={place} value={place}>
                    {place}
                    <div>Kommune</div>
                  </Suggestion.Option>)}
              </Suggestion.List>
            </Suggestion>
          </Field>
        </Dialog.Block>
        <Dialog.Block>
          <Button variant="outline" onClick={() => dialogRef.current?.close()}>
            Avbryt
          </Button>
        </Dialog.Block>
      </Dialog>
    </>;
}`,...($=(U=p.parameters)==null?void 0:U.docs)==null?void 0:$.source}}};var G,X,J;h.parameters={...h.parameters,docs:{...(G=h.parameters)==null?void 0:G.docs,source:{originalSource:`() => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return <>
      <Button onClick={() => dialogRef.current?.show()}>Open Dialog</Button>
      <Dialog ref={dialogRef} modal={false}>
        <Heading>Non-modal dialog</Heading>
        <Paragraph>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio
          ducimus sunt et.
        </Paragraph>
      </Dialog>
    </>;
}`,...(J=(X=h.parameters)==null?void 0:X.docs)==null?void 0:J.source}}};var Z,ee,ne;k.parameters={...k.parameters,docs:{...(Z=k.parameters)==null?void 0:Z.docs,source:{originalSource:`() => {
  const outerDialogRef = useRef<HTMLDialogElement>(null);
  const innerDialogRef = useRef<HTMLDialogElement>(null);
  return <>
      <Button command="show-modal" commandfor="OuterDialog">
        Open Outer Dialog
      </Button>
      <Dialog id={'OuterDialog'} ref={outerDialogRef} onClose={() => {
      outerDialogRef.current?.close();
    }}>
        <Heading style={{
        marginBottom: 'var(--ds-size-2)'
      }}>Outer dialog</Heading>
        <Paragraph style={{
        marginBottom: 'var(--ds-size-4)'
      }}>
          This is the outer dialog. You can open another dialog from here.
        </Paragraph>
        <Surface horizontal gap={2}>
          <Button variant="filled" onClick={() => innerDialogRef.current?.showModal()}>
            Open Inner Dialog
          </Button>
          <Button command="close" commandFor="OuterDialog">
            Close
          </Button>
        </Surface>

        <Dialog id="InnerDialog" ref={innerDialogRef} onClose={() => {
        innerDialogRef.current?.close();
      }}>
          <Heading style={{
          marginBottom: 'var(--ds-size-2)'
        }}>Inner dialog</Heading>
          <Paragraph style={{
          marginBottom: 'var(--ds-size-4)'
        }}>
            This dialog was opened from within the outer dialog.
          </Paragraph>
          <Button variant="outline" command="close" commandFor="InnerDialog">
            Close
          </Button>
        </Dialog>
      </Dialog>
    </>;
}`,...(ne=(ee=k.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};var ae,oe,ie;u.parameters={...u.parameters,docs:{...(ae=u.parameters)==null?void 0:ae.docs,source:{originalSource:`() => {
  const id = useId();
  return <>
      <Button command="show-modal" commandfor={id}>
        Åpne dialog
      </Button>
      <Dialog id={id}>
        <Heading style={{
        marginBottom: 'var(--ds-size-2)'
      }}>Lukkeknappen følger språket</Heading>
        <Paragraph>
          Bytt språk i verktøylinjen. Skjermlesere leser «Lukk dialogvindu» på bokmål, «Lukk dialogvindauge» på nynorsk
          og «Close dialog» på engelsk.
        </Paragraph>
      </Dialog>
    </>;
}`,...(ie=(oe=u.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};export{x as BackdropClosedbyAny,u as CloseButtonName,h as DialogNonModal,j as DialogWithForm,y as DialogWithMaxWidth,v as DialogWithOpenProp,p as DialogWithSuggestion,k as NestedDialogs,f as Preview,B as WithHeaderAndFooter,D as WithRef,De as __namedExportsOrder,fe as default};
