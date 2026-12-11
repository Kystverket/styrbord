var De=Object.defineProperty;var s=(c,r)=>De(c,"name",{value:r,configurable:!0});import{am as n,r as w,j as e,ah as B,I as _,av as l,aw as O,ax as N,P as R,ay as we,az as a,aA as b}from"./iframe-DwzMgrHu.js";import{u as S}from"./use-checkbox-group-DZqqRZFy.js";import{u as Be}from"./use-pagination-03Yu_g40.js";import"./preload-helper-WZGGo0DI.js";const Ve={title:"Komponenter/Skjema/Checkbox",component:n,tags:["autodocs","ds-override"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/checkbox/overview)"}}}},h={args:{label:"Checkbox label",description:"Description",disabled:!1,readOnly:!1,value:"value"}},H={args:{value:"value","aria-label":"Checkbox"}},u=s(c=>{const{getCheckboxProps:r,validationMessageProps:o}=S({value:["epost"],...c});return e.jsxs(l,{children:[e.jsx(l.Legend,{children:"Hvordan vil du helst at vi skal kontakte deg?"}),e.jsx(l.Description,{children:"Velg alle alternativene som er relevante for deg."}),e.jsx(n,{label:"E-post",...r("epost")}),e.jsx(n,{label:"Telefon",...r("telefon")}),e.jsx(n,{label:"SMS",...r("sms")}),e.jsx(O,{...o})]})},"Group");u.args={name:"my-group",disabled:!1,error:""};const k=s(()=>e.jsxs(l,{children:[e.jsx(l.Legend,{children:"Bekreft at du er over 18 år"}),e.jsx(l.Description,{children:"For at vi skal kunne sende deg opplysningen du ber om, må du bekrefte at du er myndig."}),e.jsx(n,{label:"Jeg bekrefter at jeg er over 18 år",value:"samtykke"})]}),"OneOption"),L={render:u,args:{...u.args,name:"my-error",error:"Du må velge minst to kontaktalternativ"}},v=s((c,r)=>{const o={barnehage:{label:"Barnehage"},grunnskole:{label:"Grunnskole"},videregaende:{label:"Videregående"}},{getCheckboxProps:d,validationMessageProps:m,value:g,setValue:x}=S({name:"my-controlled",value:["barnehage","videregaende"],...c}),D=s((i,p)=>i.includes(p)?i.filter(Ee=>Ee!==p):i.concat(p),"toggle"),t=g.length>0;return e.jsxs(e.Fragment,{children:[e.jsxs(l,{children:[e.jsx(l.Legend,{children:"Utdanningsnivå"}),Object.entries(o).map(([i,{label:p}])=>e.jsx(n,{id:`${r.id}-${i}`,label:p,...d(i)},i))]}),e.jsx(O,{...m}),e.jsx(N,{}),e.jsx(R,{children:"(Annet innhold)"}),e.jsx(N,{}),e.jsxs("div",{style:{display:"flex",gap:"var(--ds-size-2)"},children:[e.jsx(R,{children:t?"Viser innhold for:":"Viser alt innhold"}),t&&g.map(i=>e.jsx(we.Removable,{"aria-label":`Slett ${o[i].label}`,onClick:s(()=>x(D(g,i)),"onClick"),children:o[i].label},i))]}),t&&e.jsx(B,{style:{width:"fit-content"},variant:"outline",onClick:s(()=>x([]),"onClick"),children:"Tøm filtre"})]})},"Controlled");v.parameters={layout:"padded",customStyles:{display:"flex",gap:"var(--ds-size-4)",flexDirection:"column"}};const I={args:{...u.args,name:"my-readonly",readOnly:!0},render:u},E={args:{...h.args,name:"my-disabled",disabled:!0},render:u},M=[{id:1,navn:"Lise Nordmann",epost:"lise@nordmann.no",telefon:"68051156"},{id:2,navn:"Kari Nordmann",epost:"kari@nordmann.no",telefon:"68059679"},{id:3,navn:"Ola Nordmann",epost:"ola@nordmann.no",telefon:"68055731"},{id:4,navn:"Per Nordmann",epost:"per@nordmann.no",telefon:"68059631"}],C=s((c,r)=>{const{getCheckboxProps:o}=S({name:r.id,value:["2","3"],...c});return e.jsxs(a,{children:[e.jsxs("colgroup",{children:[e.jsx("col",{style:{width:"1px"}}),e.jsx("col",{}),e.jsx("col",{})]}),e.jsx(a.Head,{children:e.jsxs(a.Row,{children:[e.jsx(a.HeaderCell,{children:e.jsx(n,{"aria-label":"Velg alle",...o({allowIndeterminate:!0,value:"all"})})}),e.jsx(a.HeaderCell,{children:"Navn"}),e.jsx(a.HeaderCell,{children:"E-post"})]})}),e.jsx(a.Body,{children:M.map(d=>e.jsxs(a.Row,{children:[e.jsx(a.Cell,{children:e.jsx(n,{"aria-labelledby":`${r.id}-${d.id}-name`,...o(d.id.toString())})}),e.jsx(a.Cell,{id:`${r.id}-${d.id}-name`,children:d.navn}),e.jsx(a.Cell,{children:d.epost})]},d.id))})]})},"InTable"),j=s(c=>{const{getCheckboxProps:r,validationMessageProps:o,value:d}=S({value:["epost"],...c}),[m,g]=w.useState(!1);return e.jsxs(e.Fragment,{children:["Dine kommunikasjonskanaler: ",d.join(", "),m?e.jsxs(e.Fragment,{children:[e.jsxs(B,{onClick:s(()=>g(!1),"onClick"),children:[e.jsx(_,{material:"download","aria-hidden":!0})," Lagre"]}),e.jsxs(l,{children:[e.jsx(l.Legend,{children:"Hvordan vil du helst at vi skal kontakte deg?"}),e.jsx(l.Description,{children:"Velg alle alternativene som er relevante for deg."}),e.jsx(n,{label:"E-post",...r("epost")}),e.jsx(n,{label:"Telefon",...r("telefon")}),e.jsx(n,{label:"SMS",...r("sms")}),e.jsx(O,{...o})]})]}):e.jsxs(B,{onClick:s(()=>g(!0),"onClick"),variant:"outline",children:[e.jsx(_,{material:"edit","aria-hidden":!0})," Rediger"]})]})},"Conditional"),P=s(c=>{const[o,d]=w.useState(1),{getCheckboxProps:m}=S({...c}),g=Math.ceil(M.length/3),x=Be({currentPage:o,setCurrentPage:d,totalPages:g,showPages:g}),D=w.useMemo(()=>{const t=(o-1)*3;return M.slice(t,t+3)},[o]);return e.jsxs("div",{children:[e.jsxs(a,{children:[e.jsx(a.Head,{children:e.jsxs(a.Row,{children:[e.jsx(a.HeaderCell,{children:e.jsx(n,{"aria-label":"Select all",...m({allowIndeterminate:!0,value:"all"})})}),e.jsx(a.HeaderCell,{children:"Navn"}),e.jsx(a.HeaderCell,{children:"Epost"}),e.jsx(a.HeaderCell,{children:"Telefon"})]})}),e.jsx(a.Body,{children:D.map(t=>e.jsxs(a.Row,{children:[e.jsx(a.Cell,{children:e.jsx(n,{"aria-label":"Check "+t.id,...m({value:t.id.toString()})})}),e.jsx(a.Cell,{children:t.navn}),e.jsx(a.Cell,{children:t.epost}),e.jsx(a.Cell,{children:t.telefon})]},t.id))})]}),e.jsx(b,{children:e.jsxs(b.List,{children:[e.jsx(b.Item,{children:e.jsx(b.Button,{...x.prevButtonProps,children:"Forrige"})}),x.pages.map(({itemKey:t,buttonProps:i,page:p})=>e.jsx(b.Item,{children:typeof p=="number"&&e.jsx(b.Button,{...i,"aria-label":`Side ${p}`,children:p})},t)),e.jsx(b.Item,{children:e.jsx(b.Button,{...x.nextButtonProps,children:"Neste"})})]})})]})},"InTableWithPagination"),y=s(()=>e.jsxs(l,{children:[e.jsx(l.Legend,{children:"Hvor lenge har du jobbet i det offentlige?"}),e.jsx(n,{label:"I under ett år",value:"0-3"}),e.jsx(n,{label:"Fra 1-3 år",value:"1-3"}),e.jsx(n,{label:"Mer enn 3 år",value:"3+"})]}),"ContentEx1"),f=s(()=>e.jsxs(l,{children:[e.jsx(l.Legend,{children:"Hva liker du best med jobben din?"}),e.jsx(n,{label:"Jeg liker å jobbe med selvstendige oppgaver",value:"selvstendige"}),e.jsx(n,{label:"Jeg elsker møter",value:"moter"}),e.jsx(n,{label:"Lunsjen er best",value:"lunsj"}),e.jsx(n,{label:"Jeg liker å møte kolleger",value:"kolleger"})]}),"ContentEx2"),T=s(()=>e.jsxs(l,{children:[e.jsx(l.Legend,{children:"Hva liker du best med jobben din?"}),e.jsx(n,{label:"Selvstendige oppgaver",value:"selvstendige"}),e.jsx(n,{label:"Møter",value:"moter"}),e.jsx(n,{label:"Lunsj",value:"lunsj"}),e.jsx(n,{label:"Kolleger",value:"kolleger"})]}),"ContentEx3"),F=s(()=>e.jsxs(l,{style:{maxHeight:"300px"},children:[e.jsx(l.Legend,{children:"Hva liker du best med jobben din?"}),e.jsx(n,{label:"Selvstendige oppgaver",value:"selvstendige",variant:"outline"}),e.jsx(n,{label:"Møter",value:"moter",variant:"outline"}),e.jsx(n,{label:"Lunsj",value:"lunsj",variant:"outline"}),e.jsx(n,{label:"Kolleger",value:"kolleger",variant:"outline"}),e.jsx(n,{label:"Selvstendige oppgaver",value:"selvstendige",variant:"outline"}),e.jsx(n,{label:"Møter",value:"moter",variant:"outline"}),e.jsx(n,{label:"Lunsj",value:"lunsj",variant:"outline"}),e.jsx(n,{label:"Kolleger",value:"kolleger",variant:"outline"})]}),"Outline");u.__docgenInfo={description:"",methods:[],displayName:"Group"};k.__docgenInfo={description:"",methods:[],displayName:"OneOption"};v.__docgenInfo={description:"",methods:[],displayName:"Controlled"};C.__docgenInfo={description:"",methods:[],displayName:"InTable"};j.__docgenInfo={description:"",methods:[],displayName:"Conditional"};P.__docgenInfo={description:"",methods:[],displayName:"InTableWithPagination"};y.__docgenInfo={description:"",methods:[],displayName:"ContentEx1"};f.__docgenInfo={description:"",methods:[],displayName:"ContentEx2"};T.__docgenInfo={description:"",methods:[],displayName:"ContentEx3"};F.__docgenInfo={description:"",methods:[],displayName:"Outline"};const Ge=["Preview","AriaLabel","Group","OneOption","WithError","Controlled","ReadOnly","Disabled","InTable","Conditional","InTableWithPagination","ContentEx1","ContentEx2","ContentEx3","Outline"];var V,G,$;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    label: 'Checkbox label',
    description: 'Description',
    disabled: false,
    readOnly: false,
    value: 'value'
  }
}`,...($=(G=h.parameters)==null?void 0:G.docs)==null?void 0:$.source}}};var K,J,A;H.parameters={...H.parameters,docs:{...(K=H.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    value: 'value',
    'aria-label': 'Checkbox'
  }
}`,...(A=(J=H.parameters)==null?void 0:J.docs)==null?void 0:A.source}}};var W,z,U;u.parameters={...u.parameters,docs:{...(W=u.parameters)==null?void 0:W.docs,source:{originalSource:`args => {
  const {
    getCheckboxProps,
    validationMessageProps
  } = useCheckboxGroup({
    value: ['epost'],
    ...args
  });
  return <Fieldset>
      <Fieldset.Legend>Hvordan vil du helst at vi skal kontakte deg?</Fieldset.Legend>
      <Fieldset.Description>Velg alle alternativene som er relevante for deg.</Fieldset.Description>
      <Checkbox label="E-post" {...getCheckboxProps('epost')} />
      <Checkbox label="Telefon" {...getCheckboxProps('telefon')} />
      <Checkbox label="SMS" {...getCheckboxProps('sms')} />
      <ValidationMessage {...validationMessageProps} />
    </Fieldset>;
}`,...(U=(z=u.parameters)==null?void 0:z.docs)==null?void 0:U.source}}};var q,Q,X;k.parameters={...k.parameters,docs:{...(q=k.parameters)==null?void 0:q.docs,source:{originalSource:`() => <Fieldset>
    <Fieldset.Legend>Bekreft at du er over 18 år</Fieldset.Legend>
    <Fieldset.Description>
      For at vi skal kunne sende deg opplysningen du ber om, må du bekrefte at du er myndig.
    </Fieldset.Description>
    <Checkbox label="Jeg bekrefter at jeg er over 18 år" value="samtykke" />
  </Fieldset>`,...(X=(Q=k.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,Z,ee;L.parameters={...L.parameters,docs:{...(Y=L.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: Group,
  args: {
    ...Group.args,
    name: 'my-error',
    error: 'Du må velge minst to kontaktalternativ' // TODO: useCheckbox when hook is ready
  }
}`,...(ee=(Z=L.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ne,ae,le;v.parameters={...v.parameters,docs:{...(ne=v.parameters)==null?void 0:ne.docs,source:{originalSource:`(args, context) => {
  const choices: Choices = {
    barnehage: {
      label: 'Barnehage'
    },
    grunnskole: {
      label: 'Grunnskole'
    },
    videregaende: {
      label: 'Videregående'
    }
  };
  const {
    getCheckboxProps,
    validationMessageProps,
    value,
    setValue
  } = useCheckboxGroup({
    name: 'my-controlled',
    value: ['barnehage', 'videregaende'],
    ...args
  });
  const toggle = (haystack: string[], needle: string) => haystack.includes(needle) ? haystack.filter(v => v !== needle) : haystack.concat(needle);
  const isFiltered = value.length > 0;
  return <>
      <Fieldset>
        <Fieldset.Legend>Utdanningsnivå</Fieldset.Legend>
        {Object.entries(choices).map(([v, {
        label
      }]) => <Checkbox key={v} id={\`\${context.id}-\${v}\`} label={label} {...getCheckboxProps(v)} />)}
      </Fieldset>
      <ValidationMessage {...validationMessageProps} />
      <Divider />
      <Paragraph>(Annet innhold)</Paragraph>
      <Divider />
      <div style={{
      display: 'flex',
      gap: 'var(--ds-size-2)'
    }}>
        <Paragraph>{isFiltered ? 'Viser innhold for:' : 'Viser alt innhold'}</Paragraph>
        {isFiltered && value.map(v => <Chip.Removable key={v} aria-label={\`Slett \${choices[v].label}\`} onClick={() => setValue(toggle(value, v))}>
              {choices[v].label}
            </Chip.Removable>)}
      </div>
      {isFiltered && <Button style={{
      width: 'fit-content'
    }} variant="outline" onClick={() => setValue([])}>
          Tøm filtre
        </Button>}
    </>;
}`,...(le=(ae=v.parameters)==null?void 0:ae.docs)==null?void 0:le.source}}};var re,se,te;I.parameters={...I.parameters,docs:{...(re=I.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...Group.args,
    name: 'my-readonly',
    readOnly: true
  },
  render: Group
}`,...(te=(se=I.parameters)==null?void 0:se.docs)==null?void 0:te.source}}};var oe,ie,de;E.parameters={...E.parameters,docs:{...(oe=E.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    ...Preview.args,
    name: 'my-disabled',
    disabled: true
  },
  render: Group
}`,...(de=(ie=E.parameters)==null?void 0:ie.docs)==null?void 0:de.source}}};var ce,ue,ge;C.parameters={...C.parameters,docs:{...(ce=C.parameters)==null?void 0:ce.docs,source:{originalSource:`(args, context) => {
  const {
    getCheckboxProps
  } = useCheckboxGroup({
    name: context.id,
    value: ['2', '3'],
    ...args
  });
  return <Table>
      <colgroup>
        {/* ensure the first column only takes up the necessary space */}
        <col style={{
        width: '1px'
      }} />
        <col />
        <col />
      </colgroup>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>
            <Checkbox aria-label="Velg alle" {...getCheckboxProps({
            allowIndeterminate: true,
            value: 'all'
          })} />
          </Table.HeaderCell>
          <Table.HeaderCell>Navn</Table.HeaderCell>
          <Table.HeaderCell>E-post</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {tableData.map(person => <Table.Row key={person.id}>
            <Table.Cell>
              <Checkbox aria-labelledby={\`\${context.id}-\${person.id}-name\`} {...getCheckboxProps(person.id.toString())} />
            </Table.Cell>
            <Table.Cell id={\`\${context.id}-\${person.id}-name\`}>{person.navn}</Table.Cell>
            <Table.Cell>{person.epost}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(ge=(ue=C.parameters)==null?void 0:ue.docs)==null?void 0:ge.source}}};var pe,be,me;j.parameters={...j.parameters,docs:{...(pe=j.parameters)==null?void 0:pe.docs,source:{originalSource:`args => {
  const {
    getCheckboxProps,
    validationMessageProps,
    value
  } = useCheckboxGroup({
    value: ['epost'],
    ...args
  });
  const [open, setOpen] = useState(false);
  return <>
      Dine kommunikasjonskanaler: {value.join(', ')}
      {open ? <>
          <Button onClick={() => setOpen(false)}>
            <Icon material="download" aria-hidden /> Lagre
          </Button>
          <Fieldset>
            <Fieldset.Legend>Hvordan vil du helst at vi skal kontakte deg?</Fieldset.Legend>
            <Fieldset.Description>Velg alle alternativene som er relevante for deg.</Fieldset.Description>
            <Checkbox label="E-post" {...getCheckboxProps('epost')} />
            <Checkbox label="Telefon" {...getCheckboxProps('telefon')} />
            <Checkbox label="SMS" {...getCheckboxProps('sms')} />
            <ValidationMessage {...validationMessageProps} />
          </Fieldset>
        </> : <Button onClick={() => setOpen(true)} variant="outline">
          <Icon material="edit" aria-hidden /> Rediger
        </Button>}
    </>;
}`,...(me=(be=j.parameters)==null?void 0:be.docs)==null?void 0:me.source}}};var xe,ve,he;P.parameters={...P.parameters,docs:{...(xe=P.parameters)==null?void 0:xe.docs,source:{originalSource:`args => {
  const itemsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);
  const {
    getCheckboxProps
  } = useCheckboxGroup({
    ...args
  });
  const totalPages = Math.ceil(tableData.length / itemsPerPage);
  const pagination = usePagination({
    currentPage,
    setCurrentPage,
    totalPages,
    showPages: totalPages
  });

  // Compute the slice of users to display on the current page
  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return tableData.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage]);
  return <div>
      <Table>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>
              <Checkbox aria-label="Select all" {...getCheckboxProps({
              allowIndeterminate: true,
              value: 'all'
            })} />
            </Table.HeaderCell>
            <Table.HeaderCell>Navn</Table.HeaderCell>
            <Table.HeaderCell>Epost</Table.HeaderCell>
            <Table.HeaderCell>Telefon</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {currentData.map(user => <Table.Row key={user.id}>
              <Table.Cell>
                <Checkbox aria-label={'Check ' + user.id} {...getCheckboxProps({
              value: user.id.toString()
            })} />
              </Table.Cell>
              <Table.Cell>{user.navn}</Table.Cell>
              <Table.Cell>{user.epost}</Table.Cell>
              <Table.Cell>{user.telefon}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
      </Table>
      <Pagination>
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Button {...pagination.prevButtonProps}>Forrige</Pagination.Button>
          </Pagination.Item>
          {pagination.pages.map(({
          itemKey,
          buttonProps,
          page
        }) => <Pagination.Item key={itemKey}>
              {typeof page === 'number' && <Pagination.Button {...buttonProps} aria-label={\`Side \${page}\`}>
                  {page}
                </Pagination.Button>}
            </Pagination.Item>)}
          <Pagination.Item>
            <Pagination.Button {...pagination.nextButtonProps}>Neste</Pagination.Button>
          </Pagination.Item>
        </Pagination.List>
      </Pagination>
    </div>;
}`,...(he=(ve=P.parameters)==null?void 0:ve.docs)==null?void 0:he.source}}};var ke,Ce,je;y.parameters={...y.parameters,docs:{...(ke=y.parameters)==null?void 0:ke.docs,source:{originalSource:`() => <Fieldset>
    <Fieldset.Legend>Hvor lenge har du jobbet i det offentlige?</Fieldset.Legend>
    <Checkbox label="I under ett år" value="0-3" />
    <Checkbox label="Fra 1-3 år" value="1-3" />
    <Checkbox label="Mer enn 3 år" value="3+" />
  </Fieldset>`,...(je=(Ce=y.parameters)==null?void 0:Ce.docs)==null?void 0:je.source}}};var Pe,ye,fe;f.parameters={...f.parameters,docs:{...(Pe=f.parameters)==null?void 0:Pe.docs,source:{originalSource:`() => <Fieldset>
    <Fieldset.Legend>Hva liker du best med jobben din?</Fieldset.Legend>
    <Checkbox label="Jeg liker å jobbe med selvstendige oppgaver" value="selvstendige" />
    <Checkbox label="Jeg elsker møter" value="moter" />
    <Checkbox label="Lunsjen er best" value="lunsj" />
    <Checkbox label="Jeg liker å møte kolleger" value="kolleger" />
  </Fieldset>`,...(fe=(ye=f.parameters)==null?void 0:ye.docs)==null?void 0:fe.source}}};var Te,Fe,Se;T.parameters={...T.parameters,docs:{...(Te=T.parameters)==null?void 0:Te.docs,source:{originalSource:`() => <Fieldset>
    <Fieldset.Legend>Hva liker du best med jobben din?</Fieldset.Legend>
    <Checkbox label="Selvstendige oppgaver" value="selvstendige" />
    <Checkbox label="Møter" value="moter" />
    <Checkbox label="Lunsj" value="lunsj" />
    <Checkbox label="Kolleger" value="kolleger" />
  </Fieldset>`,...(Se=(Fe=T.parameters)==null?void 0:Fe.docs)==null?void 0:Se.source}}};var He,Le,Ie;F.parameters={...F.parameters,docs:{...(He=F.parameters)==null?void 0:He.docs,source:{originalSource:`() => <Fieldset style={{
  maxHeight: '300px'
}}>
    <Fieldset.Legend>Hva liker du best med jobben din?</Fieldset.Legend>

    <Checkbox label="Selvstendige oppgaver" value="selvstendige" variant="outline" />
    <Checkbox label="Møter" value="moter" variant="outline" />
    <Checkbox label="Lunsj" value="lunsj" variant="outline" />
    <Checkbox label="Kolleger" value="kolleger" variant="outline" />
    <Checkbox label="Selvstendige oppgaver" value="selvstendige" variant="outline" />
    <Checkbox label="Møter" value="moter" variant="outline" />
    <Checkbox label="Lunsj" value="lunsj" variant="outline" />
    <Checkbox label="Kolleger" value="kolleger" variant="outline" />
  </Fieldset>`,...(Ie=(Le=F.parameters)==null?void 0:Le.docs)==null?void 0:Ie.source}}};export{H as AriaLabel,j as Conditional,y as ContentEx1,f as ContentEx2,T as ContentEx3,v as Controlled,E as Disabled,u as Group,C as InTable,P as InTableWithPagination,k as OneOption,F as Outline,h as Preview,I as ReadOnly,L as WithError,Ge as __namedExportsOrder,Ve as default};
