import{ao as n,j as a,d as o,b1 as c,ap as e}from"./iframe-Dt-YlbRH.js";import{c as d}from"./Cat 1-CDyACPiq.js";import{c as x}from"./Cat 2-CSvMt87v.js";import{c as N}from"./Cat 3-BufVA38a.js";import"./preload-helper-Dp1pzeXC.js";const y=""+new URL("Cat 4-CQz1b0oN.jpg",import.meta.url).href,K={title:"Components/Data display/AvatarStack",component:n,tags:["autodocs","kyv","beta"],parameters:{layout:"padded"},args:{size:42,gap:2,overlap:16,radius:32},argTypes:{size:{control:{type:"range",min:16,max:128,step:1}},gap:{control:{type:"range",min:0,max:16,step:1}},overlap:{control:{type:"range",min:0,max:128,step:1}},radius:{control:{type:"range",min:0,max:64,step:1}}}},T=a.jsxs(a.Fragment,{children:[a.jsx("li",{children:a.jsx(e,{"aria-label":"Magnus Ekset",initials:"ME"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Ola Nordmann",children:a.jsx("img",{src:d,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Kari Nordmann",children:a.jsx("img",{src:x,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Anne Hansen",initials:"AH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Per Hansen",initials:"PH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Lise Dahl",initials:"LD"})})]}),p=a.jsxs(a.Fragment,{children:[a.jsx("li",{children:a.jsx(e,{"aria-label":"Ola Nordmann",children:a.jsx("img",{src:d,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Kari Nordmann",children:a.jsx("img",{src:x,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Tore Hansen",children:a.jsx("img",{src:N,alt:""})})})]}),E=a.jsxs(a.Fragment,{children:[a.jsx("li",{children:a.jsx(e,{"aria-label":"Magnus Ekset",initials:"ME"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Anne Hansen",initials:"AH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Per Hansen",initials:"PH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Lise Dahl",initials:"LD"})})]}),s=r=>a.jsx(n,{...r,children:E}),i=r=>a.jsxs(o,{gap:6,children:[a.jsxs(o,{children:[a.jsx("p",{children:"expandable (hover or focus to expand)"}),a.jsx(n,{...r,expandable:!0,children:p})]}),a.jsxs(o,{children:[a.jsx("p",{children:'expandable="fixed" (width stays constant)'}),a.jsx(n,{...r,expandable:"fixed",children:p})]})]}),t=r=>a.jsxs(n,{...r,"aria-label":"Deltakere i møtet",children:[T,a.jsx("li",{children:"+14"})]}),l=r=>a.jsxs(o,{children:[a.jsx("p",{children:"expandable — tooltip on hover"}),a.jsxs(n,{...r,expandable:!0,"aria-label":"Deltakere i møtet",children:[a.jsx("li",{children:a.jsx(c,{content:"Ola Nordmann",children:a.jsx(e,{"aria-label":"Ola Nordmann",children:a.jsx("img",{src:d,alt:""})})})}),a.jsx("li",{children:a.jsx(c,{content:"Kari Nordmann",children:a.jsx(e,{"aria-label":"Kari Nordmann",children:a.jsx("img",{src:x,alt:""})})})}),a.jsx("li",{children:a.jsx(c,{content:"Anne Hansen",children:a.jsx(e,{"aria-label":"Anne Hansen",children:a.jsx("img",{src:N,alt:""})})})}),a.jsx("li",{children:a.jsx(c,{content:"Per Hansen",children:a.jsx(e,{"aria-label":"Per Hansen",children:a.jsx("img",{src:y,alt:""})})})})]})]});s.__docgenInfo={description:"",methods:[],displayName:"Preview"};i.__docgenInfo={description:"",methods:[],displayName:"Expandable"};t.__docgenInfo={description:"",methods:[],displayName:"WithSuffix"};l.__docgenInfo={description:"",methods:[],displayName:"ExpandableWithTooltips"};const W=["Preview","Expandable","WithSuffix","ExpandableWithTooltips"];var m,j,h;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:"args => <AvatarStack {...args}>{textAvatars}</AvatarStack>",...(h=(j=s.parameters)==null?void 0:j.docs)==null?void 0:h.source}}};var g,b,u;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`args => <Surface gap={6}>
    <Surface>
      <p>expandable (hover or focus to expand)</p>
      <AvatarStack {...args} expandable>
        {imageAvatars}
      </AvatarStack>
    </Surface>
    <Surface>
      <p>expandable="fixed" (width stays constant)</p>
      <AvatarStack {...args} expandable="fixed">
        {imageAvatars}
      </AvatarStack>
    </Surface>
  </Surface>`,...(u=(b=i.parameters)==null?void 0:b.docs)==null?void 0:u.source}}};var v,A,f;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`args => <AvatarStack {...args} aria-label="Deltakere i møtet">
    {mixedAvatars}
    <li>+14</li>
  </AvatarStack>`,...(f=(A=t.parameters)==null?void 0:A.docs)==null?void 0:f.source}}};var S,k,H;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`args => <Surface>
    <p>expandable — tooltip on hover</p>
    <AvatarStack {...args} expandable aria-label="Deltakere i møtet">
      <li>
        <Tooltip content="Ola Nordmann">
          <Avatar aria-label="Ola Nordmann">
            <img src={cat1} alt="" />
          </Avatar>
        </Tooltip>
      </li>
      <li>
        <Tooltip content="Kari Nordmann">
          <Avatar aria-label="Kari Nordmann">
            <img src={cat2} alt="" />
          </Avatar>
        </Tooltip>
      </li>
      <li>
        <Tooltip content="Anne Hansen">
          <Avatar aria-label="Anne Hansen">
            <img src={cat3} alt="" />
          </Avatar>
        </Tooltip>
      </li>
      <li>
        <Tooltip content="Per Hansen">
          <Avatar aria-label="Per Hansen">
            <img src={cat4} alt="" />
          </Avatar>
        </Tooltip>
      </li>
    </AvatarStack>
  </Surface>`,...(H=(k=l.parameters)==null?void 0:k.docs)==null?void 0:H.source}}};export{i as Expandable,l as ExpandableWithTooltips,s as Preview,t as WithSuffix,W as __namedExportsOrder,K as default};
