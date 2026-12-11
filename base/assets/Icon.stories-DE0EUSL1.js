var v=Object.defineProperty;var c=(r,a)=>v(r,"name",{value:a,configurable:!0});import{S as E,I as n,j as e,d as t,P as o,f as F,r as m,i as N,b as L,s as T}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const J={title:"Grunnleggende/Ikoner",component:n,decorators:[E],tags:["autodocs","kyv"],argTypes:{}},A={arrow_back:"Navigerer tilbake",arrow_right_alt:"Navigerer framover, indikere at handlingen vil føre til en annen side eller visning",content_copy:"Kopierer eller dupliserer"},p=["2xs","xs","sm","md","lg","xl","2xl","3xl"],s=[...L,...T],d=c(()=>e.jsx("table",{children:N.map((r,a)=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"1rem"},children:e.jsx(n,{material:r})}),e.jsxs("td",{style:{padding:"0.5rem"},children:[e.jsx(o,{"data-weight":"medium",children:r}),e.jsx(o,{"data-size":"sm",children:A[r]})]}),e.jsx("td",{style:{padding:"0rem"},children:e.jsx(n,{material:r,background:s[a%s.length],title:s[a%s.length]})}),e.jsx("td",{style:{padding:"0.5rem"},children:s[a%s.length]})]},r))}),"IconShowcase"),l=c(()=>e.jsx("table",{children:p.map(r=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"0.5rem",textAlign:"center"},children:e.jsx(n,{size:r,material:"anchor"})}),e.jsx("td",{style:{padding:"0.5rem",textAlign:"center"},children:e.jsx(n,{size:r,material:"anchor",background:"lyng"})}),e.jsxs("td",{style:{padding:"0.5rem"},children:['size="',r,'" ',r==="md"?"(default)":""]})]},r))}),"IconSizing"),g=c(()=>e.jsx(t,{gap:4,children:p.map(r=>e.jsx(m.Fragment,{children:["description","mail","water"].map(a=>e.jsx(t,{gap:1,p:1,children:["bottom-right","bottom-left","top-right","top-left"].map(h=>e.jsx(m.Fragment,{children:e.jsxs(t,{horizontal:!0,gap:4,align:"center",p:2,children:[e.jsx(n,{size:r,material:a,background:"hav"}),["arrow_back","arrow_forward","mail","person","add","delete"].map(u=>e.jsx(m.Fragment,{children:e.jsx(n,{size:r,material:a,indicator:u,indicatorPosition:h,background:"lyng"})},r+a+u))]})},r+a+h))},r+a))},r))}),"IconIndicator"),D=["svg","gif","webp"],i=c(({file:r})=>e.jsxs(t,{gap:6,children:[e.jsxs(t,{gap:1,children:[e.jsx(o,{"data-weight":"medium",children:"Sizes"}),e.jsx(o,{"data-size":"sm",children:"Try to change file in story"})]}),e.jsxs(t,{horizontal:!0,gap:4,align:"center",children:[p.map(a=>e.jsx(n,{size:a,file:r},a)),e.jsx(n,{size:"lg",file:r,background:"lyng"})]}),e.jsx(o,{"data-weight":"medium",children:"Examples:"}),e.jsx(t,{gap:2,children:[...F,...D].map(a=>e.jsxs(t,{horizontal:!0,gap:3,align:"center",children:[e.jsx(n,{size:"xl",file:a}),e.jsx(o,{children:a})]},a))})]}),"IconFile");i.args={file:"pdf"};i.argTypes={file:{control:"text",description:`Try these file extensions: ${F.join(", ")}. Longer ones get their usual short form (docx → DOC, json → JSO); anything else is cut to three characters.`}};d.__docgenInfo={description:"",methods:[],displayName:"IconShowcase"};l.__docgenInfo={description:"",methods:[],displayName:"IconSizing"};g.__docgenInfo={description:"",methods:[],displayName:"IconIndicator"};i.__docgenInfo={description:"",methods:[],displayName:"IconFile"};const K=["IconShowcase","IconSizing","IconIndicator","IconFile"];var x,f,I;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`() => {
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
}`,...(I=(f=d.parameters)==null?void 0:f.docs)==null?void 0:I.source}}};var y,j,z;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`() => {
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
}`,...(z=(j=l.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var S,b,k;g.parameters={...g.parameters,docs:{...(S=g.parameters)==null?void 0:S.docs,source:{originalSource:`() => {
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
}`,...(k=(b=g.parameters)==null?void 0:b.docs)==null?void 0:k.source}}};var w,P,_;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`({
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
}`,...(_=(P=i.parameters)==null?void 0:P.docs)==null?void 0:_.source}}};export{i as IconFile,g as IconIndicator,d as IconShowcase,l as IconSizing,K as __namedExportsOrder,J as default};
