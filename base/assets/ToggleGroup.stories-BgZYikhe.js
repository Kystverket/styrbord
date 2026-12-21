var A=Object.defineProperty;var l=(r,p)=>A(r,"name",{value:p,configurable:!0});import{b2 as n,r as z,j as e,d as o,I as t,ay as N,P as a,ai as C,b3 as u}from"./iframe-DnMB3yc0.js";import"./preload-helper-WZGGo0DI.js";const R={title:"Komponenter/Skjema/ToggleGroup",component:n,tags:["autodocs","ds-override"],decorators:[r=>e.jsx("div",{style:{maxWidth:"80vw"},children:e.jsx(r,{})})],parameters:{docs:{description:{component:["Toggle group samler relaterte alternativer. Komponenten består av en gruppe knapper som henger","sammen, der bare én knapp kan velges om gangen.","","[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/toggle-group/overview)"].join(`
`)},customizations:['- **Dempet standard.** Styrbord bruker `data-color="neutral"` og `variant="secondary"` når du ikke',"  setter dem, ikke Designsystemets `primary`. En ToggleGroup står ofte sammen med andre komponenter, for","  eksempel over en liste eller et kart, og skal ikke konkurrere med hovedhandlingen.",'- **Sterkere variant ved behov.** Sett `variant="primary"` eller en annen `data-color` når valget er det',"  viktigste i visningen.","- Props og `ToggleGroup.Item` er ellers som i Designsystemet."].join(`
`)}}},i=l(r=>e.jsxs(n,{...r,children:[e.jsx(n.Item,{value:"innboks",children:"Innboks"}),e.jsx(n.Item,{value:"utkast",children:"Utkast"}),e.jsx(n.Item,{value:"arkiv",children:"Arkiv"}),e.jsx(n.Item,{value:"sendt",children:"Sendt"})]}),"Preview");i.args={defaultValue:"innboks",name:"toggle-group-nuts"};const g=l(()=>e.jsxs(o,{gap:6,children:[e.jsxs(o,{children:[e.jsx(a,{children:"Primary / Primary"}),e.jsxs(n,{defaultValue:"btn1",variant:"primary","data-color":"primary",children:[e.jsx(n.Item,{value:"btn1",children:"Button"}),e.jsx(n.Item,{value:"btn2",children:"Button"}),e.jsx(n.Item,{value:"btn3",children:"Button"}),e.jsx(n.Item,{value:"btn4",children:"Button"})]})]}),e.jsxs(o,{children:[e.jsx(a,{children:"Primary / Neutral"}),e.jsxs(n,{defaultValue:"btn1",variant:"primary","data-color":"neutral",children:[e.jsx(n.Item,{value:"btn1",children:"Button"}),e.jsx(n.Item,{value:"btn2",children:"Button"}),e.jsx(n.Item,{value:"btn3",children:"Button"}),e.jsx(n.Item,{value:"btn4",children:"Button"})]})]}),e.jsxs(o,{children:[e.jsx(a,{children:"Secondary / Primary"}),e.jsxs(n,{defaultValue:"btn1",variant:"secondary","data-color":"primary",children:[e.jsx(n.Item,{value:"btn1",children:"Button"}),e.jsx(n.Item,{value:"btn2",children:"Button"}),e.jsx(n.Item,{value:"btn3",children:"Button"}),e.jsx(n.Item,{value:"btn4",children:"Button"})]})]}),e.jsxs(o,{children:[e.jsx(a,{children:"Secondary / Neutral (standard)"}),e.jsxs(n,{defaultValue:"btn1",variant:"secondary","data-color":"neutral",children:[e.jsx(n.Item,{value:"btn1",children:"Button"}),e.jsx(n.Item,{value:"btn2",children:"Button"}),e.jsx(n.Item,{value:"btn3",children:"Button"}),e.jsx(n.Item,{value:"btn4",children:"Button"})]})]})]}),"Variants"),s=l(()=>{const r=e.jsxs(e.Fragment,{children:[e.jsx(u,{content:"Align left",children:e.jsx(n.Item,{value:"option-1",icon:!0,children:e.jsx(t,{material:"format_align_left",title:"AlignLeftIcon"})})}),e.jsx(u,{content:"Align center",children:e.jsx(n.Item,{value:"option-2",icon:!0,children:e.jsx(t,{material:"format_align_center",title:"AlignCenterIcon"})})}),e.jsx(u,{content:"Align right",children:e.jsx(n.Item,{value:"option-3",icon:!0,children:e.jsx(t,{material:"format_align_right",title:"AlignRightIcon"})})})]});return e.jsxs(o,{gap:6,children:[e.jsxs(o,{children:[e.jsx(a,{children:"Primary / Primary"}),e.jsx(n,{defaultValue:"option-1",variant:"primary","data-color":"primary",children:r})]}),e.jsxs(o,{children:[e.jsx(a,{children:"Primary / Neutral"}),e.jsx(n,{defaultValue:"option-1",variant:"primary","data-color":"neutral",children:r})]}),e.jsxs(o,{children:[e.jsx(a,{children:"Secondary / Primary"}),e.jsx(n,{defaultValue:"option-1",variant:"secondary","data-color":"primary",children:r})]}),e.jsxs(o,{children:[e.jsx(a,{children:"Secondary / Neutral (standard)"}),e.jsx(n,{defaultValue:"option-1",variant:"secondary","data-color":"neutral",children:r})]})]})},"IconVariants"),d=l(()=>e.jsxs(o,{gap:6,children:[e.jsxs(o,{children:[e.jsx(a,{children:"With icons and text"}),e.jsxs(n,{defaultValue:"innboks",children:[e.jsxs(n.Item,{value:"innboks",children:[e.jsx(t,{material:"mail","aria-hidden":!0}),"Innboks"]}),e.jsxs(n.Item,{value:"utkast",children:[e.jsx(t,{material:"edit_document","aria-hidden":!0}),"Utkast"]}),e.jsxs(n.Item,{value:"sendt",children:[e.jsx(t,{material:"send","aria-hidden":!0}),"Sendt"]})]})]}),e.jsxs(o,{children:[e.jsx(a,{children:"Icons only"}),e.jsxs(n,{defaultValue:"option-1",children:[e.jsx(u,{content:"Align left",children:e.jsx(n.Item,{value:"option-1",icon:!0,children:e.jsx(t,{material:"format_align_left",title:"AlignLeftIcon"})})}),e.jsx(u,{content:"Align center",children:e.jsx(n.Item,{value:"option-2",icon:!0,children:e.jsx(t,{material:"format_align_center",title:"AlignCenterIcon"})})}),e.jsx(u,{content:"Align right",children:e.jsx(n.Item,{value:"option-3",icon:!0,children:e.jsx(t,{material:"format_align_right",title:"AlignRightIcon"})})})]})]}),e.jsxs(o,{children:[e.jsx(a,{children:"On subtle background"}),e.jsx(o,{"data-color":"neutral","data-color-variant":"subtle",p:6,radius:"md",children:e.jsxs(n,{defaultValue:"galleri",variant:"secondary","data-color":"neutral",children:[e.jsx(n.Item,{value:"galleri",children:"Galleri"}),e.jsx(n.Item,{value:"liste",children:"Liste"})]})})]})]}),"Examples"),c=l(()=>e.jsxs(o,{horizontal:!0,gap:12,children:[e.jsxs(o,{gap:4,children:[e.jsx(a,{children:"ToggleGroup"}),e.jsxs(n,{defaultValue:"btn1","data-size":"sm",children:[e.jsx(n.Item,{value:"btn1",children:"Button"}),e.jsx(n.Item,{value:"btn2",children:"Button"}),e.jsx(n.Item,{value:"btn3",children:"Button"}),e.jsx(n.Item,{value:"btn4",children:"Button"})]}),e.jsxs(n,{defaultValue:"btn1","data-size":"md",children:[e.jsx(n.Item,{value:"btn1",children:"Button"}),e.jsx(n.Item,{value:"btn2",children:"Button"}),e.jsx(n.Item,{value:"btn3",children:"Button"}),e.jsx(n.Item,{value:"btn4",children:"Button"})]}),e.jsxs(n,{defaultValue:"btn1","data-size":"lg",children:[e.jsx(n.Item,{value:"btn1",children:"Button"}),e.jsx(n.Item,{value:"btn2",children:"Button"}),e.jsx(n.Item,{value:"btn3",children:"Button"}),e.jsx(n.Item,{value:"btn4",children:"Button"})]})]}),e.jsxs(o,{gap:4,children:[e.jsx(a,{children:"IconToggleGroup"}),e.jsxs(n,{defaultValue:"option-1","data-size":"sm",children:[e.jsx(n.Item,{value:"option-1",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-2",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-3",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-4",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})})]}),e.jsxs(n,{defaultValue:"option-1","data-size":"md",children:[e.jsx(n.Item,{value:"option-1",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-2",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-3",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-4",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})})]}),e.jsxs(n,{defaultValue:"option-1","data-size":"lg",children:[e.jsx(n.Item,{value:"option-1",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-2",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-3",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})}),e.jsx(n.Item,{value:"option-4",icon:!0,children:e.jsx(t,{material:"download",title:"Download"})})]})]})]}),"Sizes"),m=l(()=>{const[r,p]=z.useState("utkast");return e.jsxs(o,{gap:4,children:[e.jsxs(n,{value:r,onChange:p,children:[e.jsxs(n.Item,{value:"innboks",children:[e.jsx(t,{material:"mail","aria-hidden":!0}),"Innboks"]}),e.jsxs(n.Item,{value:"utkast",children:[e.jsx(t,{material:"edit_document","aria-hidden":!0}),"Utkast"]}),e.jsxs(n.Item,{value:"arkiv",children:[e.jsx(t,{material:"archive","aria-hidden":!0}),"Arkiv"]}),e.jsxs(n.Item,{value:"sendt",children:[e.jsx(t,{material:"send","aria-hidden":!0}),"Sendt"]})]}),e.jsx(N,{}),e.jsxs(a,{children:["Du har valgt: ",r]}),e.jsx(C,{"data-size":"sm",onClick:l(()=>p("arkiv"),"onClick"),children:"Velg Arkiv"})]})},"Controlled");i.__docgenInfo={description:"",methods:[],displayName:"Preview"};g.__docgenInfo={description:"",methods:[],displayName:"Variants"};s.__docgenInfo={description:"",methods:[],displayName:"IconVariants"};d.__docgenInfo={description:"",methods:[],displayName:"Examples"};c.__docgenInfo={description:"",methods:[],displayName:"Sizes"};m.__docgenInfo={description:"",methods:[],displayName:"Controlled"};const O=["Preview","Variants","IconVariants","Examples","Sizes","Controlled"];var I,h,v;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`args => {
  return <ToggleGroup {...args}>
      <ToggleGroup.Item value="innboks">Innboks</ToggleGroup.Item>
      <ToggleGroup.Item value="utkast">Utkast</ToggleGroup.Item>
      <ToggleGroup.Item value="arkiv">Arkiv</ToggleGroup.Item>
      <ToggleGroup.Item value="sendt">Sendt</ToggleGroup.Item>
    </ToggleGroup>;
}`,...(v=(h=i.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var T,G,x;g.parameters={...g.parameters,docs:{...(T=g.parameters)==null?void 0:T.docs,source:{originalSource:`() => {
  return <Surface gap={6}>
      <Surface>
        <Paragraph>Primary / Primary</Paragraph>
        <ToggleGroup defaultValue="btn1" variant="primary" data-color="primary">
          <ToggleGroup.Item value="btn1">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn2">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn3">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn4">Button</ToggleGroup.Item>
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>Primary / Neutral</Paragraph>
        <ToggleGroup defaultValue="btn1" variant="primary" data-color="neutral">
          <ToggleGroup.Item value="btn1">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn2">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn3">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn4">Button</ToggleGroup.Item>
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>Secondary / Primary</Paragraph>
        <ToggleGroup defaultValue="btn1" variant="secondary" data-color="primary">
          <ToggleGroup.Item value="btn1">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn2">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn3">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn4">Button</ToggleGroup.Item>
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>Secondary / Neutral (standard)</Paragraph>
        <ToggleGroup defaultValue="btn1" variant="secondary" data-color="neutral">
          <ToggleGroup.Item value="btn1">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn2">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn3">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn4">Button</ToggleGroup.Item>
        </ToggleGroup>
      </Surface>
    </Surface>;
}`,...(x=(G=g.parameters)==null?void 0:G.docs)==null?void 0:x.source}}};var j,f,b;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`() => {
  const iconItems = <>
      <Tooltip content="Align left">
        <ToggleGroup.Item value="option-1" icon>
          <Icon material="format_align_left" title="AlignLeftIcon" />
        </ToggleGroup.Item>
      </Tooltip>
      <Tooltip content="Align center">
        <ToggleGroup.Item value="option-2" icon>
          <Icon material="format_align_center" title="AlignCenterIcon" />
        </ToggleGroup.Item>
      </Tooltip>
      <Tooltip content="Align right">
        <ToggleGroup.Item value="option-3" icon>
          <Icon material="format_align_right" title="AlignRightIcon" />
        </ToggleGroup.Item>
      </Tooltip>
    </>;
  return <Surface gap={6}>
      <Surface>
        <Paragraph>Primary / Primary</Paragraph>
        <ToggleGroup defaultValue="option-1" variant="primary" data-color="primary">
          {iconItems}
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>Primary / Neutral</Paragraph>
        <ToggleGroup defaultValue="option-1" variant="primary" data-color="neutral">
          {iconItems}
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>Secondary / Primary</Paragraph>
        <ToggleGroup defaultValue="option-1" variant="secondary" data-color="primary">
          {iconItems}
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>Secondary / Neutral (standard)</Paragraph>
        <ToggleGroup defaultValue="option-1" variant="secondary" data-color="neutral">
          {iconItems}
        </ToggleGroup>
      </Surface>
    </Surface>;
}`,...(b=(f=s.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var y,S,k;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`() => {
  return <Surface gap={6}>
      <Surface>
        <Paragraph>With icons and text</Paragraph>
        <ToggleGroup defaultValue="innboks">
          <ToggleGroup.Item value="innboks">
            <Icon material="mail" aria-hidden />
            Innboks
          </ToggleGroup.Item>
          <ToggleGroup.Item value="utkast">
            <Icon material="edit_document" aria-hidden />
            Utkast
          </ToggleGroup.Item>
          <ToggleGroup.Item value="sendt">
            <Icon material="send" aria-hidden />
            Sendt
          </ToggleGroup.Item>
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>Icons only</Paragraph>
        <ToggleGroup defaultValue="option-1">
          <Tooltip content="Align left">
            <ToggleGroup.Item value="option-1" icon>
              <Icon material="format_align_left" title="AlignLeftIcon" />
            </ToggleGroup.Item>
          </Tooltip>
          <Tooltip content="Align center">
            <ToggleGroup.Item value="option-2" icon>
              <Icon material="format_align_center" title="AlignCenterIcon" />
            </ToggleGroup.Item>
          </Tooltip>
          <Tooltip content="Align right">
            <ToggleGroup.Item value="option-3" icon>
              <Icon material="format_align_right" title="AlignRightIcon" />
            </ToggleGroup.Item>
          </Tooltip>
        </ToggleGroup>
      </Surface>
      <Surface>
        <Paragraph>On subtle background</Paragraph>
        <Surface data-color="neutral" data-color-variant="subtle" p={6} radius="md">
          <ToggleGroup defaultValue="galleri" variant="secondary" data-color="neutral">
            <ToggleGroup.Item value="galleri">Galleri</ToggleGroup.Item>
            <ToggleGroup.Item value="liste">Liste</ToggleGroup.Item>
          </ToggleGroup>
        </Surface>
      </Surface>
    </Surface>;
}`,...(k=(S=d.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var B,w,P;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`() => {
  return <Surface horizontal gap={12}>
      <Surface gap={4}>
        <Paragraph>ToggleGroup</Paragraph>
        <ToggleGroup defaultValue="btn1" data-size="sm">
          <ToggleGroup.Item value="btn1">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn2">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn3">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn4">Button</ToggleGroup.Item>
        </ToggleGroup>
        <ToggleGroup defaultValue="btn1" data-size="md">
          <ToggleGroup.Item value="btn1">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn2">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn3">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn4">Button</ToggleGroup.Item>
        </ToggleGroup>
        <ToggleGroup defaultValue="btn1" data-size="lg">
          <ToggleGroup.Item value="btn1">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn2">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn3">Button</ToggleGroup.Item>
          <ToggleGroup.Item value="btn4">Button</ToggleGroup.Item>
        </ToggleGroup>
      </Surface>
      <Surface gap={4}>
        <Paragraph>IconToggleGroup</Paragraph>
        <ToggleGroup defaultValue="option-1" data-size="sm">
          <ToggleGroup.Item value="option-1" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-2" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-3" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-4" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
        </ToggleGroup>
        <ToggleGroup defaultValue="option-1" data-size="md">
          <ToggleGroup.Item value="option-1" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-2" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-3" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-4" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
        </ToggleGroup>
        <ToggleGroup defaultValue="option-1" data-size="lg">
          <ToggleGroup.Item value="option-1" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-2" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-3" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
          <ToggleGroup.Item value="option-4" icon>
            <Icon material="download" title="Download" />
          </ToggleGroup.Item>
        </ToggleGroup>
      </Surface>
    </Surface>;
}`,...(P=(w=c.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};var V,_,D;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`() => {
  const [value, setValue] = useState<string>('utkast');
  return <Surface gap={4}>
      <ToggleGroup value={value} onChange={setValue}>
        <ToggleGroup.Item value="innboks">
          <Icon material="mail" aria-hidden />
          Innboks
        </ToggleGroup.Item>
        <ToggleGroup.Item value="utkast">
          <Icon material="edit_document" aria-hidden />
          Utkast
        </ToggleGroup.Item>
        <ToggleGroup.Item value="arkiv">
          <Icon material="archive" aria-hidden />
          Arkiv
        </ToggleGroup.Item>
        <ToggleGroup.Item value="sendt">
          <Icon material="send" aria-hidden />
          Sendt
        </ToggleGroup.Item>
      </ToggleGroup>
      <Divider />
      <Paragraph>Du har valgt: {value}</Paragraph>
      <Button data-size="sm" onClick={() => setValue('arkiv')}>
        Velg Arkiv
      </Button>
    </Surface>;
}`,...(D=(_=m.parameters)==null?void 0:_.docs)==null?void 0:D.source}}};export{m as Controlled,d as Examples,s as IconVariants,i as Preview,c as Sizes,g as Variants,O as __namedExportsOrder,R as default};
