var E=Object.defineProperty;var i=(n,y)=>E(n,"name",{value:y,configurable:!0});import{ao as r,j as a,d,b1 as o,ap as e}from"./iframe-DwzMgrHu.js";import{c as x}from"./Cat 1-CDyACPiq.js";import{c as p}from"./Cat 2-CSvMt87v.js";import{c as T}from"./Cat 3-BufVA38a.js";import"./preload-helper-WZGGo0DI.js";const P=""+new URL("Cat 4-CQz1b0oN.jpg",import.meta.url).href,I={title:"Komponenter/Datavisning/AvatarStack",component:r,tags:["autodocs","kyv","beta"],parameters:{layout:"padded"},args:{size:42,gap:2,overlap:16,radius:32},argTypes:{size:{control:{type:"range",min:16,max:128,step:1}},gap:{control:{type:"range",min:0,max:16,step:1}},overlap:{control:{type:"range",min:0,max:128,step:1}},radius:{control:{type:"range",min:0,max:64,step:1}}}},_=a.jsxs(a.Fragment,{children:[a.jsx("li",{children:a.jsx(e,{"aria-label":"Magnus Ekset",initials:"ME"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Ola Nordmann",children:a.jsx("img",{src:x,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Kari Nordmann",children:a.jsx("img",{src:p,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Anne Hansen",initials:"AH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Per Hansen",initials:"PH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Lise Dahl",initials:"LD"})})]}),m=a.jsxs(a.Fragment,{children:[a.jsx("li",{children:a.jsx(e,{"aria-label":"Ola Nordmann",children:a.jsx("img",{src:x,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Kari Nordmann",children:a.jsx("img",{src:p,alt:""})})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Tore Hansen",children:a.jsx("img",{src:T,alt:""})})})]}),D=a.jsxs(a.Fragment,{children:[a.jsx("li",{children:a.jsx(e,{"aria-label":"Magnus Ekset",initials:"ME"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Anne Hansen",initials:"AH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Per Hansen",initials:"PH"})}),a.jsx("li",{children:a.jsx(e,{"aria-label":"Lise Dahl",initials:"LD"})})]}),s=i(n=>a.jsx(r,{...n,children:D}),"Preview"),t=i(n=>a.jsxs(d,{gap:6,children:[a.jsxs(d,{children:[a.jsx("p",{children:"expandable (hover or focus to expand)"}),a.jsx(r,{...n,expandable:!0,children:m})]}),a.jsxs(d,{children:[a.jsx("p",{children:'expandable="fixed" (width stays constant)'}),a.jsx(r,{...n,expandable:"fixed",children:m})]})]}),"Expandable"),l=i(n=>a.jsxs(r,{...n,"aria-label":"Deltakere i møtet",children:[_,a.jsx("li",{children:"+14"})]}),"WithSuffix"),c=i(n=>a.jsxs(d,{children:[a.jsx("p",{children:"expandable — tooltip on hover"}),a.jsxs(r,{...n,expandable:!0,"aria-label":"Deltakere i møtet",children:[a.jsx("li",{children:a.jsx(o,{content:"Ola Nordmann",children:a.jsx(e,{"aria-label":"Ola Nordmann",children:a.jsx("img",{src:x,alt:""})})})}),a.jsx("li",{children:a.jsx(o,{content:"Kari Nordmann",children:a.jsx(e,{"aria-label":"Kari Nordmann",children:a.jsx("img",{src:p,alt:""})})})}),a.jsx("li",{children:a.jsx(o,{content:"Anne Hansen",children:a.jsx(e,{"aria-label":"Anne Hansen",children:a.jsx("img",{src:T,alt:""})})})}),a.jsx("li",{children:a.jsx(o,{content:"Per Hansen",children:a.jsx(e,{"aria-label":"Per Hansen",children:a.jsx("img",{src:P,alt:""})})})})]})]}),"ExpandableWithTooltips");s.__docgenInfo={description:"",methods:[],displayName:"Preview"};t.__docgenInfo={description:"",methods:[],displayName:"Expandable"};l.__docgenInfo={description:"",methods:[],displayName:"WithSuffix"};c.__docgenInfo={description:"",methods:[],displayName:"ExpandableWithTooltips"};const M=["Preview","Expandable","WithSuffix","ExpandableWithTooltips"];var j,h,g;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:"args => <AvatarStack {...args}>{textAvatars}</AvatarStack>",...(g=(h=s.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var b,v,u;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`args => <Surface gap={6}>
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
  </Surface>`,...(u=(v=t.parameters)==null?void 0:v.docs)==null?void 0:u.source}}};var A,f,S;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`args => <AvatarStack {...args} aria-label="Deltakere i møtet">
    {mixedAvatars}
    <li>+14</li>
  </AvatarStack>`,...(S=(f=l.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};var k,H,N;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`args => <Surface>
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
  </Surface>`,...(N=(H=c.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};export{t as Expandable,c as ExpandableWithTooltips,s as Preview,l as WithSuffix,M as __namedExportsOrder,I as default};
