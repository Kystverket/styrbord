var ur=Object.defineProperty;var s=(e,r)=>ur(e,"name",{value:r,configurable:!0});import{ak as o,j as a,d as m,b as mr,s as gr}from"./iframe-BoThZ4Qd.js";import"./preload-helper-WZGGo0DI.js";const Sr={title:"Components/Data display/Tag",component:o,tags:["autodocs","ds"],argTypes:{"data-size":{control:"radio",options:["sm","md","lg"]}},parameters:{customStyles:{justifyContent:"start"},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tag/overview)"}}}},n=[...mr,...gr],z={args:{children:"New"}},x=["sm","md","lg"],c=s(({...e})=>a.jsx(m,{horizontal:!0,wrap:!0,gap:2,children:x.map(r=>a.jsxs(a.Fragment,{children:[a.jsx(o,{"data-size":r,...e,children:r},r),a.jsx(o,{icon:"anchor","data-size":r,...e,children:r},r)]}))}),"Sizes");c.parameters={customStyles:{display:"flex",alignItems:"center",gap:"var(--ds-size-2)"}};const i=s(({...e})=>a.jsx(m,{horizontal:!0,wrap:!0,gap:2,children:n.map(r=>a.jsx(o,{"data-color":r,...e,children:r},r))}),"Colors");i.parameters={customStyles:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"var(--ds-size-2)",height:"100%",width:"100%",placeItems:"center"}};const d=s(({...e})=>a.jsx(m,{horizontal:!0,wrap:!0,gap:2,children:n.map(r=>a.jsx(o,{variant:"outline","data-color":r,...e,children:r},r))}),"Borders");d.parameters={customStyles:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"var(--ds-size-2)",height:"100%",width:"100%",placeItems:"center"}};const g=s(({...e})=>a.jsx(a.Fragment,{children:n.map(r=>a.jsx(o,{radius:"full","data-color":r,...e,children:r},r))}),"Rounded"),h=s(({...e})=>a.jsx(a.Fragment,{children:x.map(r=>a.jsx(o,{radius:"full","data-size":r,...e,children:r},r))}),"RoundedWithSizes"),f=s(({...e})=>a.jsx(a.Fragment,{children:n.map(r=>a.jsx(o,{radius:"full",variant:"outline","data-color":r,...e,children:r},r))}),"RoundedWithBorders"),S={args:{children:"Status",icon:"check_circle"}},t=s(({...e})=>a.jsxs(m,{gap:4,children:[a.jsx(m,{horizontal:!0,wrap:!0,gap:2,align:"center",children:x.map(r=>a.jsxs(o,{icon:"calendar_month","data-size":r,...e,children:['data-size="',r,'"']},r))}),a.jsx(m,{horizontal:!0,wrap:!0,gap:2,align:"center",children:x.map(r=>a.jsx("div",{"data-size":r,children:a.jsxs(o,{icon:"calendar_month",...e,children:["arvet ",r]})},r))})]}),"WithIconSizes"),y={args:{children:"Status","data-color-transparent":!0}},T={args:{children:"Status",icon:"check_circle",radius:"full","data-color":"accent","data-color-transparent":!0}},l=s(({...e})=>a.jsx(a.Fragment,{children:n.map(r=>a.jsx(o,{icon:"info","data-color":r,...e,children:r},r))}),"WithIconColors");l.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};const p=s(({...e})=>a.jsx(a.Fragment,{children:n.map(r=>a.jsx(o,{radius:"full",icon:"info",variant:"outline","data-color":r,...e,children:r},r))}),"RoundedWithIconColors");p.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};const u=s(({...e})=>a.jsx(a.Fragment,{children:n.map(r=>a.jsx(o,{radius:"full",icon:"info",variant:"outline","data-color":r,"data-color-transparent":!0,...e,children:r},r))}),"RoundedWithIconPlainColors");u.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};c.__docgenInfo={description:"",methods:[],displayName:"Sizes"};i.__docgenInfo={description:"",methods:[],displayName:"Colors"};d.__docgenInfo={description:"",methods:[],displayName:"Borders"};g.__docgenInfo={description:"",methods:[],displayName:"Rounded"};h.__docgenInfo={description:"",methods:[],displayName:"RoundedWithSizes"};f.__docgenInfo={description:"",methods:[],displayName:"RoundedWithBorders"};t.__docgenInfo={description:"The icon follows the tag's size, whether `data-size` is set on the tag or inherited from an ancestor.",methods:[],displayName:"WithIconSizes"};l.__docgenInfo={description:"",methods:[],displayName:"WithIconColors"};p.__docgenInfo={description:"",methods:[],displayName:"RoundedWithIconColors"};u.__docgenInfo={description:"",methods:[],displayName:"RoundedWithIconPlainColors"};const yr=["Preview","Sizes","Colors","Borders","Rounded","RoundedWithSizes","RoundedWithBorders","WithIcon","WithIconSizes","PlainBackground","PlainBackgroundRoundedWithIcon","WithIconColors","RoundedWithIconColors","RoundedWithIconPlainColors"];var _,j,I;z.parameters={...z.parameters,docs:{...(_=z.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    children: 'New'
  }
}`,...(I=(j=z.parameters)==null?void 0:j.docs)==null?void 0:I.source}}};var W,w,v;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`({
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
}`,...(v=(w=c.parameters)==null?void 0:w.docs)==null?void 0:v.source}}};var k,C,R;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`({
  ...rest
}) => {
  return <Surface horizontal wrap gap={2}>
      {colorVariants.map(color => <Tag key={color} data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </Surface>;
}`,...(R=(C=i.parameters)==null?void 0:C.docs)==null?void 0:R.source}}};var P,N,B;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`({
  ...rest
}) => {
  return <Surface horizontal wrap gap={2}>
      {colorVariants.map(color => <Tag key={color} variant="outline" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </Surface>;
}`,...(B=(N=d.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};var V,F,b;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(b=(F=g.parameters)==null?void 0:F.docs)==null?void 0:b.source}}};var D,q,E;h.parameters={...h.parameters,docs:{...(D=h.parameters)==null?void 0:D.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {sizes.map(size => <Tag key={size} radius="full" data-size={size} {...rest}>
          {size}
        </Tag>)}
    </>;
}`,...(E=(q=h.parameters)==null?void 0:q.docs)==null?void 0:E.source}}};var O,A,G;f.parameters={...f.parameters,docs:{...(O=f.parameters)==null?void 0:O.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" variant="outline" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(G=(A=f.parameters)==null?void 0:A.docs)==null?void 0:G.source}}};var H,J,K;S.parameters={...S.parameters,docs:{...(H=S.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    icon: 'check_circle'
  }
}`,...(K=(J=S.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var L,M,Q,U,X;t.parameters={...t.parameters,docs:{...(L=t.parameters)==null?void 0:L.docs,source:{originalSource:`({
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
}`,...(Q=(M=t.parameters)==null?void 0:M.docs)==null?void 0:Q.source},description:{story:"The icon follows the tag's size, whether `data-size` is set on the tag or inherited from an ancestor.",...(X=(U=t.parameters)==null?void 0:U.docs)==null?void 0:X.description}}};var Y,Z,$;y.parameters={...y.parameters,docs:{...(Y=y.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    'data-color-transparent': true
  }
}`,...($=(Z=y.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var rr,ar,er;T.parameters={...T.parameters,docs:{...(rr=T.parameters)==null?void 0:rr.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    icon: 'check_circle',
    radius: 'full',
    'data-color': 'accent',
    'data-color-transparent': true
  }
}`,...(er=(ar=T.parameters)==null?void 0:ar.docs)==null?void 0:er.source}}};var or,sr,nr;l.parameters={...l.parameters,docs:{...(or=l.parameters)==null?void 0:or.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} icon="info" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(nr=(sr=l.parameters)==null?void 0:sr.docs)==null?void 0:nr.source}}};var tr,cr,ir;p.parameters={...p.parameters,docs:{...(tr=p.parameters)==null?void 0:tr.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" icon="info" variant="outline" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(ir=(cr=p.parameters)==null?void 0:cr.docs)==null?void 0:ir.source}}};var dr,lr,pr;u.parameters={...u.parameters,docs:{...(dr=u.parameters)==null?void 0:dr.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" icon="info" variant="outline" data-color={color as TagProps['data-color']} data-color-transparent {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(pr=(lr=u.parameters)==null?void 0:lr.docs)==null?void 0:pr.source}}};export{d as Borders,i as Colors,y as PlainBackground,T as PlainBackgroundRoundedWithIcon,z as Preview,g as Rounded,f as RoundedWithBorders,p as RoundedWithIconColors,u as RoundedWithIconPlainColors,h as RoundedWithSizes,c as Sizes,S as WithIcon,l as WithIconColors,t as WithIconSizes,yr as __namedExportsOrder,Sr as default};
