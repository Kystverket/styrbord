var Ce=Object.defineProperty;var d=(n,r)=>Ce(n,"name",{value:r,configurable:!0});import{az as l,j as e,d as Te,r as R,am as f,aE as he}from"./iframe-BoThZ4Qd.js";import{u as me}from"./use-checkbox-group-CLxce_tT.js";import"./preload-helper-WZGGo0DI.js";const ue={title:"Components/Data display/Table",component:l,tags:["autodocs","ds-override"],parameters:{docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/table/overview)"}}}},c=d(n=>e.jsxs(l,{...n,children:[e.jsx("caption",{children:"Table caption"}),e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 1"}),e.jsx(l.HeaderCell,{children:"Header 2"}),e.jsx(l.HeaderCell,{children:"Header 3"})]})}),e.jsxs(l.Body,{children:[e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:"Cell 1"}),e.jsx(l.Cell,{children:"Cell 2"}),e.jsx(l.Cell,{children:"Cell 3"})]}),e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:"Cell 4"}),e.jsx(l.Cell,{children:"Cell 5"}),e.jsx(l.Cell,{children:"Cell 6"})]})]}),e.jsx(l.Foot,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Footer 1"}),e.jsx(l.HeaderCell,{children:"Footer 2"}),e.jsx(l.HeaderCell,{children:"Footer 3"})]})})]}),"Preview");c.args={zebra:!1,stickyHeader:!1,header:"opaque",border:!0,hover:!1,body:"white"};const b=d(n=>e.jsxs(l,{style:{tableLayout:"fixed",fontVariantNumeric:"tabular-nums"},...n,children:[e.jsx("caption",{children:"Antall søknader per måned"}),e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{scope:"col",children:"Måned"}),e.jsx(l.HeaderCell,{scope:"col",style:{textAlign:"right"},children:"2023"}),e.jsx(l.HeaderCell,{scope:"col",style:{textAlign:"right"},children:"2024"})]})}),e.jsxs(l.Body,{children:[e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{scope:"row",children:"Januar"}),e.jsx(l.Cell,{style:{textAlign:"right"},children:"1 230"}),e.jsx(l.Cell,{style:{textAlign:"right"},children:"1 450"})]}),e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{scope:"row",children:"Februar"}),e.jsx(l.Cell,{style:{textAlign:"right"},children:"980"}),e.jsx(l.Cell,{style:{textAlign:"right"},children:"1 120"})]}),e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{scope:"row",children:"Mars"}),e.jsx(l.Cell,{style:{textAlign:"right"},children:"1 150"}),e.jsx(l.Cell,{style:{textAlign:"right"},children:"1 300"})]})]})]}),"Numbers");b.args={zebra:!0,border:!0};const He=[{id:1,navn:"Lise Nordmann",epost:"lise@nordmann.no",telefon:"22345678"},{id:2,navn:"Kari Nordmann",epost:"kari@nordmann.no",telefon:"87654321"},{id:3,navn:"Ola Nordmann",epost:"ola@nordmann.no",telefon:"32345678"},{id:4,navn:"Per Nordmann",epost:"per@nordmann.no",telefon:"12345678"}],C=d(n=>{const[r,a]=R.useState(null),[o,u]=R.useState(void 0),y=d(s=>{r===s&&o==="descending"?(a(null),u(void 0)):(a(s),u(r===s&&o==="ascending"?"descending":"ascending"))},"handleSort"),be=[...He].sort((s,g)=>r===null?0:s[r]<g[r]?o==="ascending"?-1:1:s[r]>g[r]?o==="ascending"?1:-1:0);return e.jsxs(l,{...n,children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{sort:r==="navn"?o:"none",onClick:d(()=>y("navn"),"onClick"),children:"Navn"}),e.jsx(l.HeaderCell,{children:"Epost"}),e.jsx(l.HeaderCell,{sort:r==="telefon"?o:"none",onClick:d(()=>y("telefon"),"onClick"),children:"Telefon"})]})}),e.jsx(l.Body,{children:be.map(s=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:s.navn}),e.jsx(l.Cell,{children:s.epost}),e.jsx(l.Cell,{children:s.telefon})]},s.id))})]})},"Sortable");C.parameters={docs:{source:{type:"code"}}};const t=d(n=>{const r=Array.from({length:50},(a,o)=>o+1);return e.jsxs(l,{...n,children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 1"}),e.jsx(l.HeaderCell,{children:"Header 2"}),e.jsx(l.HeaderCell,{children:"Header 3"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`}),e.jsx(l.Cell,{children:`Cell ${a}3`})]},a))})]})},"StickyHeader");t.args={stickyHeader:!0,tabIndex:0};t.parameters={customStyles:{height:"280px",overflow:"auto",padding:0}};const T=d(n=>{const{getCheckboxProps:r}=me({name:"my-checkbox",value:["Kari Nordmann"]});return e.jsxs(l,{...n,children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:e.jsx(f,{"aria-label":"Velg alle ansatte",...r({allowIndeterminate:!0})})}),e.jsx(l.HeaderCell,{children:"Navn"}),e.jsx(l.HeaderCell,{children:"Stilling"}),e.jsx(l.HeaderCell,{children:"Kommentar"})]})}),e.jsx(l.Body,{children:["Kari Nordmann","Ola Nordmann","Jens Nordmann"].map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:e.jsx(f,{"aria-label":`Velg ${a}`,...r(String(a))})}),e.jsx(l.Cell,{children:a}),e.jsx(l.Cell,{children:"Rådgiver"}),e.jsx(l.Cell,{children:e.jsx(he,{"data-size":"sm","aria-label":`Textfield ${a}`})})]},a))})]})},"WithFormElements");T.parameters={docs:{source:{type:"code"}}};const h=d(n=>{const r=Array.from({length:3},(a,o)=>o+1);return e.jsxs(l,{...n,style:{tableLayout:"fixed"},children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 1"}),e.jsx(l.HeaderCell,{children:"Header 2"}),e.jsx(l.HeaderCell,{children:"Header 3"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`}),e.jsx(l.Cell,{children:`Cell ${a}3`})]},a))})]})},"FixedTable"),m=d(n=>{const r=Array.from({length:50},(a,o)=>o+1);return e.jsxs(l,{...n,children:[e.jsxs(l.Head,{children:[e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 1"}),e.jsx(l.HeaderCell,{colSpan:2,children:"Header 2"})]}),e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 3"}),e.jsx(l.HeaderCell,{children:"Header 4"}),e.jsx(l.HeaderCell,{children:"Header 5"})]})]}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`}),e.jsx(l.Cell,{children:`Cell ${a}3`})]},a))})]})},"MultipleHeaderRows"),i=d(n=>{const r=Array.from({length:3},(a,o)=>o+1);return e.jsxs(e.Fragment,{children:[e.jsxs(l,{...n,children:[e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`}),e.jsx(l.Cell,{children:`Cell ${a}3`})]},a))}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`}),e.jsx(l.Cell,{children:`Cell ${a}3`})]},a))})]}),e.jsxs(l,{...n,children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 3"}),e.jsx(l.HeaderCell,{children:"Header 4"}),e.jsx(l.HeaderCell,{children:"Header 5"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`}),e.jsx(l.Cell,{children:`Cell ${a}3`})]},a))})]}),e.jsxs(l,{...n,children:[e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`}),e.jsx(l.Cell,{children:`Cell ${a}3`})]},a))}),e.jsx(l.Foot,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Footer 1"}),e.jsx(l.HeaderCell,{children:"Footer 2"}),e.jsx(l.HeaderCell,{children:"Footer 3"})]})})]})]})},"WithBorder");i.args={border:!0};i.parameters={customStyles:{display:"grid",gap:"1rem"}};const H=d(n=>{const r=Array.from({length:4},(a,o)=>o+1);return e.jsxs(Te,{gap:4,children:[e.jsxs(l,{...n,header:"opaque",children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Neutral"}),e.jsx(l.HeaderCell,{colSpan:2,children:"Header 2"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`})]},a))})]}),e.jsxs(l,{...n,border:!0,header:"opaque","data-color":"primary",children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Primary with Border"}),e.jsx(l.HeaderCell,{colSpan:2,children:"Header 2"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`})]},a))})]}),e.jsxs(l,{...n,header:"opaque","data-color":"accent",children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Accent"}),e.jsx(l.HeaderCell,{colSpan:2,children:"Header 2"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`})]},a))})]})]})},"OpaqueHeader"),x=d(n=>{const r=Array.from({length:20},(a,o)=>o+1);return e.jsxs(l,{...n,"data-color":"primary",zebra:!0,children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Zebra 1"}),e.jsx(l.HeaderCell,{colSpan:2,children:"Header 2"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`})]},a))})]})},"Zebra"),p=d(n=>{const r=Array.from({length:10},(a,o)=>o+1);return e.jsxs(l,{...n,"data-color":"primary",children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 1"}),e.jsx(l.HeaderCell,{colSpan:2,children:"Header 2"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`})]},a))})]})},"ColorPrimary"),j=d(n=>{const r=Array.from({length:10},(a,o)=>o+1);return e.jsxs(l,{...n,"data-color":"accent",children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Header 1"}),e.jsx(l.HeaderCell,{colSpan:2,children:"Header 2"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsx(l.Cell,{children:`Cell ${a}2`})]},a))})]})},"ColorAccent"),w=d(n=>{const r=Array.from({length:30},(a,o)=>o+1);return e.jsxs(l,{...n,"data-color":"neutral","cell-padding":"md",border:!0,header:!0,radius:"md",body:"white",children:[e.jsx(l.Head,{children:e.jsxs(l.Row,{children:[e.jsx(l.HeaderCell,{children:"Saksnr."}),e.jsx(l.HeaderCell,{children:"Tittel"}),e.jsx(l.HeaderCell,{sort:"ascending",children:"Opprettet"})]})}),e.jsx(l.Body,{children:r.map(a=>e.jsxs(l.Row,{"data-unread":a%5===0?!0:void 0,"data-clickable":!0,children:[e.jsx(l.Cell,{children:`Cell ${a}1`}),e.jsxs(l.Cell,{children:[`Cell ${a}2`," lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet"]}),e.jsx(l.Cell,{"data-nowrap":!0,children:`Cell ${a}3`})]},a))})]})},"Datatable");c.__docgenInfo={description:"",methods:[],displayName:"Preview"};b.__docgenInfo={description:"",methods:[],displayName:"Numbers"};C.__docgenInfo={description:"",methods:[],displayName:"Sortable"};t.__docgenInfo={description:"",methods:[],displayName:"StickyHeader"};T.__docgenInfo={description:"",methods:[],displayName:"WithFormElements"};h.__docgenInfo={description:"",methods:[],displayName:"FixedTable"};m.__docgenInfo={description:"",methods:[],displayName:"MultipleHeaderRows"};i.__docgenInfo={description:"",methods:[],displayName:"WithBorder"};H.__docgenInfo={description:"",methods:[],displayName:"OpaqueHeader"};x.__docgenInfo={description:"",methods:[],displayName:"Zebra"};p.__docgenInfo={description:"",methods:[],displayName:"ColorPrimary"};j.__docgenInfo={description:"",methods:[],displayName:"ColorAccent"};w.__docgenInfo={description:"",methods:[],displayName:"Datatable"};const ye=["Preview","Numbers","Sortable","StickyHeader","WithFormElements","FixedTable","MultipleHeaderRows","WithBorder","OpaqueHeader","Zebra","ColorPrimary","ColorAccent","Datatable"];var $,S,B;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`args => {
  return <Table {...args}>
      <caption>Table caption</caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Header 1</Table.HeaderCell>
          <Table.HeaderCell>Header 2</Table.HeaderCell>
          <Table.HeaderCell>Header 3</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Cell 1</Table.Cell>
          <Table.Cell>Cell 2</Table.Cell>
          <Table.Cell>Cell 3</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Cell 4</Table.Cell>
          <Table.Cell>Cell 5</Table.Cell>
          <Table.Cell>Cell 6</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Foot>
        <Table.Row>
          <Table.HeaderCell>Footer 1</Table.HeaderCell>
          <Table.HeaderCell>Footer 2</Table.HeaderCell>
          <Table.HeaderCell>Footer 3</Table.HeaderCell>
        </Table.Row>
      </Table.Foot>
    </Table>;
}`,...(B=(S=c.parameters)==null?void 0:S.docs)==null?void 0:B.source}}};var _,k,F;b.parameters={...b.parameters,docs:{...(_=b.parameters)==null?void 0:_.docs,source:{originalSource:`args => <Table style={{
  tableLayout: 'fixed',
  fontVariantNumeric: 'tabular-nums'
}} {...args}>
    <caption>Antall søknader per måned</caption>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell scope="col">Måned</Table.HeaderCell>
        <Table.HeaderCell scope="col" style={{
        textAlign: 'right'
      }}>
          2023
        </Table.HeaderCell>
        <Table.HeaderCell scope="col" style={{
        textAlign: 'right'
      }}>
          2024
        </Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.HeaderCell scope="row">Januar</Table.HeaderCell>
        <Table.Cell style={{
        textAlign: 'right'
      }}>1 230</Table.Cell>
        <Table.Cell style={{
        textAlign: 'right'
      }}>1 450</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.HeaderCell scope="row">Februar</Table.HeaderCell>
        <Table.Cell style={{
        textAlign: 'right'
      }}>980</Table.Cell>
        <Table.Cell style={{
        textAlign: 'right'
      }}>1 120</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.HeaderCell scope="row">Mars</Table.HeaderCell>
        <Table.Cell style={{
        textAlign: 'right'
      }}>1 150</Table.Cell>
        <Table.Cell style={{
        textAlign: 'right'
      }}>1 300</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>`,...(F=(k=b.parameters)==null?void 0:k.docs)==null?void 0:F.source}}};var A,N,v;C.parameters={...C.parameters,docs:{...(A=C.parameters)==null?void 0:A.docs,source:{originalSource:`args => {
  const [sortField, setSortField] = useState<keyof (typeof dummyData)[0] | null>(null);
  const [sortDirection, setSortDirection] = useState<TableHeaderCellProps['sort']>(undefined);
  const handleSort = (field: keyof (typeof dummyData)[0]) => {
    if (sortField === field && sortDirection === 'descending') {
      setSortField(null);
      setSortDirection(undefined);
    } else {
      setSortField(field);
      setSortDirection(sortField === field && sortDirection === 'ascending' ? 'descending' : 'ascending');
    }
  };
  const sortedData = [...dummyData].sort((a, b) => {
    if (sortField === null) return 0;
    if (a[sortField] < b[sortField]) return sortDirection === 'ascending' ? -1 : 1;
    if (a[sortField] > b[sortField]) return sortDirection === 'ascending' ? 1 : -1;
    return 0;
  });
  return <Table {...args}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell sort={sortField === 'navn' ? sortDirection : 'none'} onClick={() => handleSort('navn')}>
            Navn
          </Table.HeaderCell>
          <Table.HeaderCell>Epost</Table.HeaderCell>
          <Table.HeaderCell sort={sortField === 'telefon' ? sortDirection : 'none'} onClick={() => handleSort('telefon')}>
            Telefon
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {sortedData.map(row => <Table.Row key={row.id}>
            <Table.Cell>{row.navn}</Table.Cell>
            <Table.Cell>{row.epost}</Table.Cell>
            <Table.Cell>{row.telefon}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(v=(N=C.parameters)==null?void 0:N.docs)==null?void 0:v.source}}};var D,I,P;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 50
  }, (_, i) => i + 1);
  return <Table {...args}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Header 1</Table.HeaderCell>
          <Table.HeaderCell>Header 2</Table.HeaderCell>
          <Table.HeaderCell>Header 3</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(row => <Table.Row key={row}>
            <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}3\`}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(P=(I=t.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var E,q,O;T.parameters={...T.parameters,docs:{...(E=T.parameters)==null?void 0:E.docs,source:{originalSource:`args => {
  const {
    getCheckboxProps
  } = useCheckboxGroup({
    name: 'my-checkbox',
    value: ['Kari Nordmann']
  });
  return <Table {...args}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>
            <Checkbox aria-label="Velg alle ansatte" {...getCheckboxProps({
            allowIndeterminate: true
          })} />
          </Table.HeaderCell>
          <Table.HeaderCell>Navn</Table.HeaderCell>
          <Table.HeaderCell>Stilling</Table.HeaderCell>
          <Table.HeaderCell>Kommentar</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {['Kari Nordmann', 'Ola Nordmann', 'Jens Nordmann'].map(row => <Table.Row key={row}>
            <Table.Cell>
              <Checkbox aria-label={\`Velg \${row}\`} {...getCheckboxProps(String(row))} />
            </Table.Cell>
            <Table.Cell>{row}</Table.Cell>
            <Table.Cell>Rådgiver</Table.Cell>
            <Table.Cell>
              <Textfield data-size="sm" aria-label={\`Textfield \${row}\`} />
            </Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(O=(q=T.parameters)==null?void 0:q.docs)==null?void 0:O.source}}};var z,K,M;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 3
  }, (_, i) => i + 1);
  return <Table {...args} style={{
    tableLayout: 'fixed'
  }}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Header 1</Table.HeaderCell>
          <Table.HeaderCell>Header 2</Table.HeaderCell>
          <Table.HeaderCell>Header 3</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(row => <Table.Row key={row}>
            <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}3\`}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(M=(K=h.parameters)==null?void 0:K.docs)==null?void 0:M.source}}};var V,W,L;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 50
  }, (_, i) => i + 1);
  return <Table {...args}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Header 1</Table.HeaderCell>
          <Table.HeaderCell colSpan={2}>Header 2</Table.HeaderCell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell>Header 3</Table.HeaderCell>
          <Table.HeaderCell>Header 4</Table.HeaderCell>
          <Table.HeaderCell>Header 5</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(row => <Table.Row key={row}>
            <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}3\`}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(L=(W=m.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var Z,J,G;i.parameters={...i.parameters,docs:{...(Z=i.parameters)==null?void 0:Z.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 3
  }, (_, i) => i + 1);
  return <>
      <Table {...args}>
        <Table.Body>
          {rows.map(row => <Table.Row key={row}>
              <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}3\`}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
        <Table.Body>
          {rows.map(row => <Table.Row key={row}>
              <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}3\`}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
      </Table>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Header 3</Table.HeaderCell>
            <Table.HeaderCell>Header 4</Table.HeaderCell>
            <Table.HeaderCell>Header 5</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map(row => <Table.Row key={row}>
              <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}3\`}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
      </Table>
      <Table {...args}>
        <Table.Body>
          {rows.map(row => <Table.Row key={row}>
              <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}3\`}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
        <Table.Foot>
          <Table.Row>
            <Table.HeaderCell>Footer 1</Table.HeaderCell>
            <Table.HeaderCell>Footer 2</Table.HeaderCell>
            <Table.HeaderCell>Footer 3</Table.HeaderCell>
          </Table.Row>
        </Table.Foot>
      </Table>
    </>;
}`,...(G=(J=i.parameters)==null?void 0:J.docs)==null?void 0:G.source}}};var Q,U,X;H.parameters={...H.parameters,docs:{...(Q=H.parameters)==null?void 0:Q.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 4
  }, (_, i) => i + 1);
  return <Surface gap={4}>
      <Table {...args} header="opaque">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Neutral</Table.HeaderCell>
            <Table.HeaderCell colSpan={2}>Header 2</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map(row => <Table.Row key={row}>
              <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
      </Table>
      <Table {...args} border header="opaque" data-color="primary">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Primary with Border</Table.HeaderCell>
            <Table.HeaderCell colSpan={2}>Header 2</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map(row => <Table.Row key={row}>
              <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
      </Table>
      <Table {...args} header="opaque" data-color="accent">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Accent</Table.HeaderCell>
            <Table.HeaderCell colSpan={2}>Header 2</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map(row => <Table.Row key={row}>
              <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
              <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
            </Table.Row>)}
        </Table.Body>
      </Table>
    </Surface>;
}`,...(X=(U=H.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};var Y,ee,le;x.parameters={...x.parameters,docs:{...(Y=x.parameters)==null?void 0:Y.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 20
  }, (_, i) => i + 1);
  return <Table {...args} data-color="primary" zebra>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Zebra 1</Table.HeaderCell>
          <Table.HeaderCell colSpan={2}>Header 2</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(row => <Table.Row key={row}>
            <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(le=(ee=x.parameters)==null?void 0:ee.docs)==null?void 0:le.source}}};var ae,re,ne;p.parameters={...p.parameters,docs:{...(ae=p.parameters)==null?void 0:ae.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 10
  }, (_, i) => i + 1);
  return <Table {...args} data-color="primary">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Header 1</Table.HeaderCell>
          <Table.HeaderCell colSpan={2}>Header 2</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(row => <Table.Row key={row}>
            <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(ne=(re=p.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var oe,de,se;j.parameters={...j.parameters,docs:{...(oe=j.parameters)==null?void 0:oe.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 10
  }, (_, i) => i + 1);
  return <Table {...args} data-color="accent">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Header 1</Table.HeaderCell>
          <Table.HeaderCell colSpan={2}>Header 2</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(row => <Table.Row key={row}>
            <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
            <Table.Cell>{\`Cell \${row}2\`}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(se=(de=j.parameters)==null?void 0:de.docs)==null?void 0:se.source}}};var te,ie,ce;w.parameters={...w.parameters,docs:{...(te=w.parameters)==null?void 0:te.docs,source:{originalSource:`args => {
  const rows = Array.from({
    length: 30
  }, (_, i) => i + 1);
  return <Table {...args} data-color="neutral" cell-padding="md" border header radius="md" body="white">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Saksnr.</Table.HeaderCell>
          <Table.HeaderCell>Tittel</Table.HeaderCell>
          <Table.HeaderCell sort="ascending">Opprettet</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(row => <Table.Row key={row} data-unread={row % 5 === 0 ? true : undefined} data-clickable>
            <Table.Cell>{\`Cell \${row}1\`}</Table.Cell>
            <Table.Cell>
              {\`Cell \${row}2\`} lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem
              ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet
            </Table.Cell>
            <Table.Cell data-nowrap>{\`Cell \${row}3\`}</Table.Cell>
          </Table.Row>)}
      </Table.Body>
    </Table>;
}`,...(ce=(ie=w.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};export{j as ColorAccent,p as ColorPrimary,w as Datatable,h as FixedTable,m as MultipleHeaderRows,b as Numbers,H as OpaqueHeader,c as Preview,C as Sortable,t as StickyHeader,i as WithBorder,T as WithFormElements,x as Zebra,ye as __namedExportsOrder,ue as default};
