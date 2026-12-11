var ur=Object.defineProperty;var s=(a,r)=>ur(a,"name",{value:r,configurable:!0});import{ak as o,j as e,d as m,b as mr,s as gr}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const Sr={title:"Komponenter/Datavisning/Tag",component:o,tags:["autodocs","ds"],argTypes:{"data-size":{control:"radio",options:["sm","md","lg"]}},parameters:{customStyles:{justifyContent:"start"},docs:{description:{component:"[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tag/overview)"}}}},n=[...mr,...gr],z={args:{children:"New"}},x=["sm","md","lg"],c=s(({...a})=>e.jsx(m,{horizontal:!0,wrap:!0,gap:2,children:x.map(r=>e.jsxs(e.Fragment,{children:[e.jsx(o,{"data-size":r,...a,children:r},r),e.jsx(o,{icon:"anchor","data-size":r,...a,children:r},r)]}))}),"Sizes");c.parameters={customStyles:{display:"flex",alignItems:"center",gap:"var(--ds-size-2)"}};const i=s(({...a})=>e.jsx(m,{horizontal:!0,wrap:!0,gap:2,children:n.map(r=>e.jsx(o,{"data-color":r,...a,children:r},r))}),"Colors");i.parameters={customStyles:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"var(--ds-size-2)",height:"100%",width:"100%",placeItems:"center"}};const d=s(({...a})=>e.jsx(m,{horizontal:!0,wrap:!0,gap:2,children:n.map(r=>e.jsx(o,{variant:"outline","data-color":r,...a,children:r},r))}),"Borders");d.parameters={customStyles:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"var(--ds-size-2)",height:"100%",width:"100%",placeItems:"center"}};const g=s(({...a})=>e.jsx(e.Fragment,{children:n.map(r=>e.jsx(o,{radius:"full","data-color":r,...a,children:r},r))}),"Rounded"),h=s(({...a})=>e.jsx(e.Fragment,{children:x.map(r=>e.jsx(o,{radius:"full","data-size":r,...a,children:r},r))}),"RoundedWithSizes"),f=s(({...a})=>e.jsx(e.Fragment,{children:n.map(r=>e.jsx(o,{radius:"full",variant:"outline","data-color":r,...a,children:r},r))}),"RoundedWithBorders"),S={args:{children:"Status",icon:"check_circle"}},t=s(({...a})=>e.jsxs(m,{gap:4,children:[e.jsx(m,{horizontal:!0,wrap:!0,gap:2,align:"center",children:x.map(r=>e.jsxs(o,{icon:"calendar_month","data-size":r,...a,children:['data-size="',r,'"']},r))}),e.jsx(m,{horizontal:!0,wrap:!0,gap:2,align:"center",children:x.map(r=>e.jsx("div",{"data-size":r,children:e.jsxs(o,{icon:"calendar_month",...a,children:["arvet ",r]})},r))})]}),"WithIconSizes"),y={args:{children:"Status","data-color-transparent":!0}},T={args:{children:"Status",icon:"check_circle",radius:"full","data-color":"accent","data-color-transparent":!0}},l=s(({...a})=>e.jsx(e.Fragment,{children:n.map(r=>e.jsx(o,{icon:"info","data-color":r,...a,children:r},r))}),"WithIconColors");l.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};const p=s(({...a})=>e.jsx(e.Fragment,{children:n.map(r=>e.jsx(o,{radius:"full",icon:"info",variant:"outline","data-color":r,...a,children:r},r))}),"RoundedWithIconColors");p.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};const u=s(({...a})=>e.jsx(e.Fragment,{children:n.map(r=>e.jsx(o,{radius:"full",icon:"info",variant:"outline","data-color":r,"data-color-transparent":!0,...a,children:r},r))}),"RoundedWithIconPlainColors");u.parameters={customStyles:{display:"flex",flexWrap:"wrap",gap:"var(--ds-size-2)"}};c.__docgenInfo={description:"",methods:[],displayName:"Sizes"};i.__docgenInfo={description:"",methods:[],displayName:"Colors"};d.__docgenInfo={description:"",methods:[],displayName:"Borders"};g.__docgenInfo={description:"",methods:[],displayName:"Rounded"};h.__docgenInfo={description:"",methods:[],displayName:"RoundedWithSizes"};f.__docgenInfo={description:"",methods:[],displayName:"RoundedWithBorders"};t.__docgenInfo={description:"The icon follows the tag's size, whether `data-size` is set on the tag or inherited from an ancestor.",methods:[],displayName:"WithIconSizes"};l.__docgenInfo={description:"",methods:[],displayName:"WithIconColors"};p.__docgenInfo={description:"",methods:[],displayName:"RoundedWithIconColors"};u.__docgenInfo={description:"",methods:[],displayName:"RoundedWithIconPlainColors"};const yr=["Preview","Sizes","Colors","Borders","Rounded","RoundedWithSizes","RoundedWithBorders","WithIcon","WithIconSizes","PlainBackground","PlainBackgroundRoundedWithIcon","WithIconColors","RoundedWithIconColors","RoundedWithIconPlainColors"];var _,j,I;z.parameters={...z.parameters,docs:{...(_=z.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    children: 'New'
  }
}`,...(I=(j=z.parameters)==null?void 0:j.docs)==null?void 0:I.source}}};var W,v,w;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`({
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
}`,...(w=(v=c.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var k,R,C;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`({
  ...rest
}) => {
  return <Surface horizontal wrap gap={2}>
      {colorVariants.map(color => <Tag key={color} data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </Surface>;
}`,...(C=(R=i.parameters)==null?void 0:R.docs)==null?void 0:C.source}}};var P,N,B;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`({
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
}`,...(E=(q=h.parameters)==null?void 0:q.docs)==null?void 0:E.source}}};var K,O,A;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`({
  ...rest
}) => {
  return <>
      {colorVariants.map(color => <Tag key={color} radius="full" variant="outline" data-color={color as TagProps['data-color']} {...rest}>
          {color}
        </Tag>)}
    </>;
}`,...(A=(O=f.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};var G,H,J;S.parameters={...S.parameters,docs:{...(G=S.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    icon: 'check_circle'
  }
}`,...(J=(H=S.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var L,M,Q,U,X;t.parameters={...t.parameters,docs:{...(L=t.parameters)==null?void 0:L.docs,source:{originalSource:`({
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
}`,...($=(Z=y.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var rr,er,ar;T.parameters={...T.parameters,docs:{...(rr=T.parameters)==null?void 0:rr.docs,source:{originalSource:`{
  args: {
    children: 'Status',
    icon: 'check_circle',
    radius: 'full',
    'data-color': 'accent',
    'data-color-transparent': true
  }
}`,...(ar=(er=T.parameters)==null?void 0:er.docs)==null?void 0:ar.source}}};var or,sr,nr;l.parameters={...l.parameters,docs:{...(or=l.parameters)==null?void 0:or.docs,source:{originalSource:`({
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
