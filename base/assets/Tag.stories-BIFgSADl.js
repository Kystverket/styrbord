import{ak as o,j as a,d as u,b as pr,s as ur}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const hr={title:"Components/Data display/Tag",component:o,tags:["autodocs","ds"],argTypes:{"data-size":{control:"radio",options:["sm","md","lg"]}},parameters:{customStyles:{justifyContent:"start"},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tag/overview)"}}}},s=[...pr,...ur],f={args:{children:"New"}},T=["sm","md","lg"],t=({...e})=>a.jsx(u,{horizontal:!0,wrap:!0,gap:2,children:T.map(r=>a.jsxs(a.Fragment,{children:[a.jsx(o,{"data-size":r,...e,children:r},r),a.jsx(o,{icon:"anchor","data-size":r,...e,children:r},r)]}))});t.parameters={customStyles:{display:"flex",alignItems:"center",gap:"var(--ds-size-2)"}};const c=({...e})=>a.jsx(u,{horizontal:!0,wrap:!0,gap:2,children:s.map(r=>a.jsx(o,{"data-color":r,...e,children:r},r))});c.parameters={customStyles:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"var(--ds-size-2)",height:"100%",width:"100%",placeItems:"center"}};const i=({...e})=>a.jsx(u,{horizontal:!0,wrap:!0,gap:2,children:s.map(r=>a.jsx(o,{variant:"outline","data-color":r,...e,children:r},r))});i.parameters={customStyles:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"var(--ds-size-2)",height:"100%",width:"100%",placeItems:"center"}};const m=({...e})=>a.jsx(a.Fragment,{children:s.map(r=>a.jsx(o,{radius:"full","data-color":r,...e,children:r},r))}),g=({...e})=>a.jsx(a.Fragment,{children:T.map(r=>a.jsx(o,{radius:"full","data-size":r,...e,children:r},r))}),h=({...e})=>a.jsx(a.Fragment,{children:s.map(r=>a.jsx(o,{radius:"full",variant:"outline","data-color":r,...e,children:r},r))}),z={args:{children:"Status",icon:"check_circle"}},n=({...e})=>a.jsxs(u,{gap:4,children:[a.jsx(u,{horizontal:!0,wrap:!0,gap:2,align:"center",children:T.map(r=>a.jsxs(o,{icon:"calendar_month","data-size":r,...e,children:['data-size="',r,'"']},r))}),a.jsx(u,{horizontal:!0,wrap:!0,gap:2,align:"center",children:T.map(r=>a.jsx("div",{"data-size":r,children:a.jsxs(o,{icon:"calendar_month",...e,children:["arvet ",r]})},r))})]}),S={args:{children:"Status","data-color-transparent":!0}},y={args:{children:"Status",icon:"check_circle",radius:"full","data-color":"accent","data-color-transparent":!0}},d=({...e})=>a.jsx(a.Fragment,{children:s.map(r=>a.jsx(o,{icon:"info","data-color":r,...e,children:r},r))});d.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};const l=({...e})=>a.jsx(a.Fragment,{children:s.map(r=>a.jsx(o,{radius:"full",icon:"info",variant:"outline","data-color":r,...e,children:r},r))});l.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};const p=({...e})=>a.jsx(a.Fragment,{children:s.map(r=>a.jsx(o,{radius:"full",icon:"info",variant:"outline","data-color":r,"data-color-transparent":!0,...e,children:r},r))});p.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};t.__docgenInfo={description:"",methods:[],displayName:"Sizes"};c.__docgenInfo={description:"",methods:[],displayName:"Colors"};i.__docgenInfo={description:"",methods:[],displayName:"Borders"};m.__docgenInfo={description:"",methods:[],displayName:"Rounded"};g.__docgenInfo={description:"",methods:[],displayName:"RoundedWithSizes"};h.__docgenInfo={description:"",methods:[],displayName:"RoundedWithBorders"};n.__docgenInfo={description:"The icon follows the tag's size, whether `data-size` is set on the tag or inherited from an ancestor.",methods:[],displayName:"WithIconSizes"};d.__docgenInfo={description:"",methods:[],displayName:"WithIconColors"};l.__docgenInfo={description:"",methods:[],displayName:"RoundedWithIconColors"};p.__docgenInfo={description:"",methods:[],displayName:"RoundedWithIconPlainColors"};const fr=["Preview","Sizes","Colors","Borders","Rounded","RoundedWithSizes","RoundedWithBorders","WithIcon","WithIconSizes","PlainBackground","PlainBackgroundRoundedWithIcon","WithIconColors","RoundedWithIconColors","RoundedWithIconPlainColors"];var x,_,j;f.parameters={...f.parameters,docs:{...(x=f.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    children: 'New'
  }
}`,...(j=(_=f.parameters)==null?void 0:_.docs)==null?void 0:j.source}}};var I,W,w;t.parameters={...t.parameters,docs:{...(I=t.parameters)==null?void 0:I.docs,source:{originalSource:`({
  ...rest
}) => {
  return <Surface horizontal wrap gap={2}>
      {sizes.map(size => <>
          <Tag key={size} data-size={size} {...rest}>
            {size}
          </Tag>
          <Tag key={size} icon="anchor" data-size={size} {...rest}>
            {size}
          </Tag>
        </>)}
    </Surface>;
}`,...(w=(W=t.parameters)==null?void 0:W.docs)==null?void 0:w.source}}};var v,k,C;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`({
  ...rest
}) => {
  return <Surface horizontal wrap gap={2}>
      {colorVariants.map(color => <Tag key={color} data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </Surface>;
}`,...(C=(k=c.parameters)==null?void 0:k.docs)==null?void 0:C.source}}};var R,P,N;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`({
  ...rest
}) => {
  return <Surface horizontal wrap gap={2}>
      {colorVariants.map(color => <Tag key={color} variant="outline" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </Surface>;
}`,...(N=(P=i.parameters)==null?void 0:P.docs)==null?void 0:N.source}}};var B,V,F;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(F=(V=m.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};var b,D,q;g.parameters={...g.parameters,docs:{...(b=g.parameters)==null?void 0:b.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {sizes.map(size => <Tag key={size} radius="full" data-size={size} {...rest}>
          {size}
        </Tag>)}
    </>;
}`,...(q=(D=g.parameters)==null?void 0:D.docs)==null?void 0:q.source}}};var E,O,A;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" variant="outline" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(A=(O=h.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};var G,H,J;z.parameters={...z.parameters,docs:{...(G=z.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    icon: 'check_circle'
  }
}`,...(J=(H=z.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,L,M,Q,U;n.parameters={...n.parameters,docs:{...(K=n.parameters)==null?void 0:K.docs,source:{originalSource:`({
  ...rest
}) => {
  return <Surface gap={4}>
      <Surface horizontal wrap gap={2} align="center">
        {sizes.map(size => <Tag key={size} icon="calendar_month" data-size={size} {...rest}>
            data-size=&quot;{size}&quot;
          </Tag>)}
      </Surface>
      <Surface horizontal wrap gap={2} align="center">
        {sizes.map(size => <div key={size} data-size={size}>
            <Tag icon="calendar_month" {...rest}>
              arvet {size}
            </Tag>
          </div>)}
      </Surface>
    </Surface>;
}`,...(M=(L=n.parameters)==null?void 0:L.docs)==null?void 0:M.source},description:{story:"The icon follows the tag's size, whether `data-size` is set on the tag or inherited from an ancestor.",...(U=(Q=n.parameters)==null?void 0:Q.docs)==null?void 0:U.description}}};var X,Y,Z;S.parameters={...S.parameters,docs:{...(X=S.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    'data-color-transparent': true
  }
}`,...(Z=(Y=S.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var $,rr,ar;y.parameters={...y.parameters,docs:{...($=y.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    icon: 'check_circle',
    radius: 'full',
    'data-color': 'accent',
    'data-color-transparent': true
  }
}`,...(ar=(rr=y.parameters)==null?void 0:rr.docs)==null?void 0:ar.source}}};var er,or,sr;d.parameters={...d.parameters,docs:{...(er=d.parameters)==null?void 0:er.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} icon="info" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(sr=(or=d.parameters)==null?void 0:or.docs)==null?void 0:sr.source}}};var nr,tr,cr;l.parameters={...l.parameters,docs:{...(nr=l.parameters)==null?void 0:nr.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" icon="info" variant="outline" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(cr=(tr=l.parameters)==null?void 0:tr.docs)==null?void 0:cr.source}}};var ir,dr,lr;p.parameters={...p.parameters,docs:{...(ir=p.parameters)==null?void 0:ir.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" icon="info" variant="outline" data-color={color as TagProps['data-color']} data-color-transparent {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(lr=(dr=p.parameters)==null?void 0:dr.docs)==null?void 0:lr.source}}};export{i as Borders,c as Colors,S as PlainBackground,y as PlainBackgroundRoundedWithIcon,f as Preview,m as Rounded,h as RoundedWithBorders,l as RoundedWithIconColors,p as RoundedWithIconPlainColors,g as RoundedWithSizes,t as Sizes,z as WithIcon,d as WithIconColors,n as WithIconSizes,fr as __namedExportsOrder,hr as default};
