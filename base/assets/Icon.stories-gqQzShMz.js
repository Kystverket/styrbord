import{S as F,I as n,j as e,d as t,P as o,f as _,r as g,i as v,b as E,s as N}from"./iframe-Ba5xSwFt.js";import"./preload-helper-Dp1pzeXC.js";const C={title:"Foundations/Icon",component:n,decorators:[F],tags:["autodocs","kyv"],argTypes:{}},L={arrow_back:"Navigerer tilbake",arrow_right_alt:"Navigerer framover, indikere at handlingen vil føre til en annen side eller visning",content_copy:"Kopierer eller dupliserer"},m=["2xs","xs","sm","md","lg","xl","2xl","3xl"],s=[...E,...N],c=()=>e.jsx("table",{children:v.map((r,a)=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"1rem"},children:e.jsx(n,{material:r})}),e.jsxs("td",{style:{padding:"0.5rem"},children:[e.jsx(o,{"data-weight":"medium",children:r}),e.jsx(o,{"data-size":"sm",children:L[r]})]}),e.jsx("td",{style:{padding:"0rem"},children:e.jsx(n,{material:r,background:s[a%s.length],title:s[a%s.length]})}),e.jsx("td",{style:{padding:"0.5rem"},children:s[a%s.length]})]},r))}),d=()=>e.jsx("table",{children:m.map(r=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"0.5rem",textAlign:"center"},children:e.jsx(n,{size:r,material:"anchor"})}),e.jsx("td",{style:{padding:"0.5rem",textAlign:"center"},children:e.jsx(n,{size:r,material:"anchor",background:"lyng"})}),e.jsxs("td",{style:{padding:"0.5rem"},children:['size="',r,'" ',r==="md"?"(default)":""]})]},r))}),l=()=>e.jsx(t,{gap:4,children:m.map(r=>e.jsx(g.Fragment,{children:["description","mail","water"].map(a=>e.jsx(t,{gap:1,p:1,children:["bottom-right","bottom-left","top-right","top-left"].map(p=>e.jsx(g.Fragment,{children:e.jsxs(t,{horizontal:!0,gap:4,align:"center",p:2,children:[e.jsx(n,{size:r,material:a,background:"hav"}),["arrow_back","arrow_forward","mail","person","add","delete"].map(h=>e.jsx(g.Fragment,{children:e.jsx(n,{size:r,material:a,indicator:h,indicatorPosition:p,background:"lyng"})},r+a+h))]})},r+a+p))},r+a))},r))}),T=["svg","gif","webp"],i=({file:r})=>e.jsxs(t,{gap:6,children:[e.jsxs(t,{gap:1,children:[e.jsx(o,{"data-weight":"medium",children:"Sizes"}),e.jsx(o,{"data-size":"sm",children:"Try to change file in story"})]}),e.jsxs(t,{horizontal:!0,gap:4,align:"center",children:[m.map(a=>e.jsx(n,{size:a,file:r},a)),e.jsx(n,{size:"lg",file:r,background:"lyng"})]}),e.jsx(o,{"data-weight":"medium",children:"Examples:"}),e.jsx(t,{gap:2,children:[..._,...T].map(a=>e.jsxs(t,{horizontal:!0,gap:3,align:"center",children:[e.jsx(n,{size:"xl",file:a}),e.jsx(o,{children:a})]},a))})]});i.args={file:"pdf"};i.argTypes={file:{control:"text",description:`Try these file extensions: ${_.join(", ")}. Longer ones get their usual short form (docx → DOC, json → JSO); anything else is cut to three characters.`}};c.__docgenInfo={description:"",methods:[],displayName:"IconShowcase"};d.__docgenInfo={description:"",methods:[],displayName:"IconSizing"};l.__docgenInfo={description:"",methods:[],displayName:"IconIndicator"};i.__docgenInfo={description:"",methods:[],displayName:"IconFile"};const O=["IconShowcase","IconSizing","IconIndicator","IconFile"];var u,x,f;c.parameters={...c.parameters,docs:{...(u=c.parameters)==null?void 0:u.docs,source:{originalSource:`() => {
  return <table>
      {iconIdList.map((iconId, index) => <tr key={iconId}>
          <td style={{
        padding: '1rem'
      }}>
            <Icon material={iconId} />
          </td>
          <td style={{
        padding: '0.5rem'
      }}>
            <Paragraph data-weight="medium">{iconId}</Paragraph>
            <Paragraph data-size="sm">{iconDescriptions[iconId]}</Paragraph>
          </td>
          <td style={{
        padding: '0rem'
      }}>
            <Icon material={iconId} background={colors[index % colors.length]} title={colors[index % colors.length]} />
          </td>
          <td style={{
        padding: '0.5rem'
      }}>{colors[index % colors.length]}</td>
        </tr>)}
    </table>;
}`,...(f=(x=c.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var I,y,j;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`() => {
  return <table>
      {sizes.map(size => <tr key={size}>
          <td style={{
        padding: '0.5rem',
        textAlign: 'center'
      }}>
            <Icon size={size} material="anchor" />
          </td>
          <td style={{
        padding: '0.5rem',
        textAlign: 'center'
      }}>
            <Icon size={size} material="anchor" background="lyng" />
          </td>
          <td style={{
        padding: '0.5rem'
      }}>
            size="{size}" {size === 'md' ? '(default)' : ''}
          </td>
        </tr>)}
    </table>;
}`,...(j=(y=d.parameters)==null?void 0:y.docs)==null?void 0:j.source}}};var z,S,b;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`() => {
  return <Surface gap={4}>
      {sizes.map(size => <Fragment key={size}>
          {(['description', 'mail', 'water'] as IconId[]).map(iconId => <Surface gap={1} p={1} key={size + iconId}>
              {(['bottom-right', 'bottom-left', 'top-right', 'top-left'] as const).map(indicatorPosition => <Fragment key={size + iconId + indicatorPosition}>
                  <Surface horizontal gap={4} align="center" p={2}>
                    <Icon size={size} material={iconId} background="hav" />
                    {(['arrow_back', 'arrow_forward', 'mail', 'person', 'add', 'delete'] as IconId[]).map(indicatorId => <Fragment key={size + iconId + indicatorId}>
                          <Icon size={size} material={iconId} indicator={indicatorId} indicatorPosition={indicatorPosition} background="lyng" />
                        </Fragment>)}
                  </Surface>
                </Fragment>)}
            </Surface>)}
        </Fragment>)}
    </Surface>;
}`,...(b=(S=l.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var k,w,P;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`({
  file
}) => {
  return <Surface gap={6}>
      <Surface gap={1}>
        <Paragraph data-weight="medium">Sizes</Paragraph>
        <Paragraph data-size="sm">Try to change file in story</Paragraph>
      </Surface>
      <Surface horizontal gap={4} align="center">
        {sizes.map(size => <Icon key={size} size={size} file={file} />)}
        <Icon size="lg" file={file} background="lyng" />
      </Surface>
      <Paragraph data-weight="medium">Examples:</Paragraph>
      <Surface gap={2}>
        {[...fileIconIdList, ...otherFileExamples].map(id => <Surface key={id} horizontal gap={3} align="center">
            <Icon size="xl" file={id} />
            <Paragraph>{id}</Paragraph>
          </Surface>)}
      </Surface>
    </Surface>;
}`,...(P=(w=i.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};export{i as IconFile,l as IconIndicator,c as IconShowcase,d as IconSizing,O as __namedExportsOrder,C as default};
