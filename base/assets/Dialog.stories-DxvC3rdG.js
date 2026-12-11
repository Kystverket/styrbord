var ee=Object.defineProperty;var i=(n,a)=>ee(n,"name",{value:a,configurable:!0});import{b9 as s,r,j as e,ah as t,H as d,P as l,aE as ne,aF as ae,aG as oe,ba as m,d as ie}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const{expect:b,userEvent:se,within:te}=__STORYBOOK_MODULE_TEST__,ue={title:"Komponenter/Dialoger og popovere/Dialog",component:s,tags:["autodocs","ds"],parameters:{layout:"fullscreen",customStyles:{display:"grid",alignItems:"start",justifyItems:"center",story:{boxSizing:"border-box",height:"100cqh",width:"100cqw"}},chromatic:{disableSnapshot:!1,modes:{mobile:{viewport:{height:600}},desktop:{viewport:{height:1080}}}},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/dialog/overview)"}}},play:i(async n=>{const a=te(n.canvasElement),o=a.getByRole("button");await se.click(o);const u=a.getByRole("dialog");await new Promise(c=>{u.addEventListener("animationend",()=>{c()})}),await b(u).toBeInTheDocument(),await b(u).toHaveAttribute("open")},"play")},h=i(n=>{const a=r.useId();return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:a,"data-color":n["data-color"],"data-size":n["data-size"],children:"Open Dialog"}),e.jsxs(s,{...n,id:a,children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog header"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),e.jsx(l,{"data-size":"sm",children:"Dialog footer"})]})]})},"Preview"),D=i(n=>{const a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:i(()=>{var o;return(o=a.current)==null?void 0:o.showModal()},"onClick"),children:"Open Dialog with ref"}),e.jsxs(s,{...n,ref:a,children:[e.jsx(l,{"data-size":"sm",children:"Dialog subtittel"}),e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog header"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),"Dialog footer"]})]})},"WithRef"),f=i(n=>{const[a,o]=r.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:i(()=>o(u=>!u),"onClick"),children:"Open Dialog with prop"}),e.jsxs(s,{...n,open:a,onClose:i(()=>o(!1),"onClose"),children:[e.jsx(l,{"data-size":"sm",children:"Dialog subtittel"}),e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog header"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),"Dialog footer"]})]})},"DialogWithOpenProp"),v=i(()=>{const n=r.useId(),a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,ref:a,closedby:"any",children:[e.jsxs(d,{children:["Dialog med ",e.jsx("code",{children:'closedby="any"'})," og en veldig lang tittel"]}),e.jsx(l,{children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."}),e.jsx(l,{"data-size":"sm",children:"Dialog footer"})]})]})},"BackdropClosedbyAny"),x=i(()=>{const n=r.useId();return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,children:[e.jsxs(s.Block,{children:[e.jsx(l,{"data-size":"sm",children:"Her er det også divider"}),e.jsx(d,{children:"Vi kan legge divider under header"})]}),e.jsxs(s.Block,{children:[e.jsx(l,{style:{marginBottom:"var(--ds-size-2)"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sodales eros justo. Aenean non mi ipsum. Cras viverra elit nec vulputate mattis. Nunc placerat euismod pulvinar. Sed nec fringilla nulla, sit amet ultricies ante. Morbi egestas venenatis massa, eu interdum leo rutrum eu. Nulla varius, mi ac feugiat lacinia, magna eros ullamcorper arcu, vel tincidunt erat leo nec tortor. Sed ut dui arcu. Morbi commodo ipsum hendrerit est imperdiet imperdiet. Etiam sed maximus nisi. Quisque posuere posuere orci, non egestas risus facilisis a. Vivamus non tempus felis, in maximus lorem. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos."}),e.jsx(l,{children:"Etiam nec tincidunt est. Integer semper sodales efficitur. Pellentesque pellentesque varius leo id congue. Integer lacinia porttitor massa id euismod. Maecenas porta, magna nec interdum eleifend, risus magna condimentum neque, a gravida nisl risus a elit. Donec accumsan metus et lectus placerat varius. Donec tristique odio arcu. Donec cursus leo a dui auctor pulvinar. Sed in elit urna. Nunc vitae magna sed nibh elementum dignissim et ut massa."})]}),e.jsx(s.Block,{children:"Og over footer"})]})]})},"WithHeaderAndFooter"),B=i(()=>{const n=r.useId(),a=r.useRef(null),[o,u]=r.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,ref:a,onClose:i(()=>u(""),"onClose"),closedby:"any",children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog med skjema"}),e.jsx(ne,{autofocus:"true",label:"Navn",value:o,onChange:i(c=>u(c.target.value),"onChange")}),e.jsxs("div",{style:{display:"flex",gap:"var(--ds-size-4)",marginTop:"var(--ds-size-4)"},children:[e.jsx(t,{onClick:i(()=>{var c;window.alert(`Du har sendt inn skjema med navn: ${o}`),(c=a.current)==null||c.close()},"onClick"),children:"Send inn skjema"}),e.jsx(t,{variant:"outline",onClick:i(()=>{var c;return(c=a.current)==null?void 0:c.close()},"onClick"),children:"Avbryt"})]})]})]})},"DialogWithForm"),j=i(()=>{const n=r.useId();return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,style:{maxWidth:1200},children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Dialog med en veldig lang bredde"}),e.jsx(l,{children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."})]})]})},"DialogWithMaxWidth"),re=["Sogndal","Oslo","Brønnøysund","Stavanger","Trondheim","Bergen","Lillestrøm"],g=i(()=>{const n=r.useId(),a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:n,children:"Open Dialog"}),e.jsxs(s,{id:n,style:{overflow:"visible"},ref:a,children:[e.jsx(s.Block,{children:e.jsx(d,{children:"Dialog med suggestion"})}),e.jsx(s.Block,{children:e.jsxs(ae,{children:[e.jsx(oe,{children:"Velg en destinasjon"}),e.jsxs(m,{children:[e.jsx(m.Input,{}),e.jsx(m.Clear,{}),e.jsxs(m.List,{children:[e.jsx(m.Empty,{children:"Tomt"}),re.map(o=>e.jsxs(m.Option,{value:o,children:[o,e.jsx("div",{children:"Kommune"})]},o))]})]})]})}),e.jsx(s.Block,{children:e.jsx(t,{variant:"outline",onClick:i(()=>{var o;return(o=a.current)==null?void 0:o.close()},"onClick"),children:"Avbryt"})})]})]})},"DialogWithSuggestion");g.parameters={a11y:{config:{rules:[{id:"aria-allowed-role",enabled:!1}]}}};const p=i(()=>{const n=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:i(()=>{var a;return(a=n.current)==null?void 0:a.show()},"onClick"),children:"Open Dialog"}),e.jsxs(s,{ref:n,modal:!1,children:[e.jsx(d,{children:"Non-modal dialog"}),e.jsx(l,{children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus sunt et."})]})]})},"DialogNonModal");p.parameters={customStyles:{padding:"var(--ds-size-18)"}};const y=i(()=>{const n=r.useRef(null),a=r.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(t,{command:"show-modal",commandfor:"OuterDialog",children:"Open Outer Dialog"}),e.jsxs(s,{id:"OuterDialog",ref:n,onClose:i(()=>{var o;(o=n.current)==null||o.close()},"onClose"),children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Outer dialog"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-4)"},children:"This is the outer dialog. You can open another dialog from here."}),e.jsxs(ie,{horizontal:!0,gap:2,children:[e.jsx(t,{variant:"filled",onClick:i(()=>{var o;return(o=a.current)==null?void 0:o.showModal()},"onClick"),children:"Open Inner Dialog"}),e.jsx(t,{command:"close",commandFor:"OuterDialog",children:"Close"})]}),e.jsxs(s,{id:"InnerDialog",ref:a,onClose:i(()=>{var o;(o=a.current)==null||o.close()},"onClose"),children:[e.jsx(d,{style:{marginBottom:"var(--ds-size-2)"},children:"Inner dialog"}),e.jsx(l,{style:{marginBottom:"var(--ds-size-4)"},children:"This dialog was opened from within the outer dialog."}),e.jsx(t,{variant:"outline",command:"close",commandFor:"InnerDialog",children:"Close"})]})]})]})},"NestedDialogs");h.__docgenInfo={description:"",methods:[],displayName:"Preview"};D.__docgenInfo={description:"",methods:[],displayName:"WithRef"};f.__docgenInfo={description:"",methods:[],displayName:"DialogWithOpenProp"};v.__docgenInfo={description:"",methods:[],displayName:"BackdropClosedbyAny"};x.__docgenInfo={description:"",methods:[],displayName:"WithHeaderAndFooter"};B.__docgenInfo={description:"",methods:[],displayName:"DialogWithForm"};j.__docgenInfo={description:"",methods:[],displayName:"DialogWithMaxWidth"};g.__docgenInfo={description:"",methods:[],displayName:"DialogWithSuggestion"};p.__docgenInfo={description:"",methods:[],displayName:"DialogNonModal"};y.__docgenInfo={description:"",methods:[],displayName:"NestedDialogs"};const me=["Preview","WithRef","DialogWithOpenProp","BackdropClosedbyAny","WithHeaderAndFooter","DialogWithForm","DialogWithMaxWidth","DialogWithSuggestion","DialogNonModal","NestedDialogs"];var R,w,O;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`args => {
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
}`,...(O=(w=h.parameters)==null?void 0:w.docs)==null?void 0:O.source}}};var S,z,k;D.parameters={...D.parameters,docs:{...(S=D.parameters)==null?void 0:S.docs,source:{originalSource:`args => {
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
}`,...(k=(z=D.parameters)==null?void 0:z.docs)==null?void 0:k.source}}};var I,P,C;f.parameters={...f.parameters,docs:{...(I=f.parameters)==null?void 0:I.docs,source:{originalSource:`args => {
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
}`,...(C=(P=f.parameters)==null?void 0:P.docs)==null?void 0:C.source}}};var H,L,_;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:`() => {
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
}`,...(_=(L=v.parameters)==null?void 0:L.docs)==null?void 0:_.source}}};var E,q,N;x.parameters={...x.parameters,docs:{...(E=x.parameters)==null?void 0:E.docs,source:{originalSource:`() => {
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
}`,...(N=(q=x.parameters)==null?void 0:q.docs)==null?void 0:N.source}}};var M,T,F;B.parameters={...B.parameters,docs:{...(M=B.parameters)==null?void 0:M.docs,source:{originalSource:`() => {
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
}`,...(F=(T=B.parameters)==null?void 0:T.docs)==null?void 0:F.source}}};var W,A,V;j.parameters={...j.parameters,docs:{...(W=j.parameters)==null?void 0:W.docs,source:{originalSource:`() => {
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
}`,...(V=(A=j.parameters)==null?void 0:A.docs)==null?void 0:V.source}}};var K,Y,Q;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`() => {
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
}`,...(Q=(Y=g.parameters)==null?void 0:Y.docs)==null?void 0:Q.source}}};var $,G,U;p.parameters={...p.parameters,docs:{...($=p.parameters)==null?void 0:$.docs,source:{originalSource:`() => {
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
}`,...(U=(G=p.parameters)==null?void 0:G.docs)==null?void 0:U.source}}};var X,J,Z;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`() => {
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
}`,...(Z=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Z.source}}};export{v as BackdropClosedbyAny,p as DialogNonModal,B as DialogWithForm,j as DialogWithMaxWidth,f as DialogWithOpenProp,g as DialogWithSuggestion,y as NestedDialogs,h as Preview,x as WithHeaderAndFooter,D as WithRef,me as __namedExportsOrder,ue as default};
