import{S,bk as r,r as D,j as e,d as E,P as d,at as O}from"./iframe-Dt-YlbRH.js";import"./preload-helper-Dp1pzeXC.js";const F={title:"Components/Data display/CompactDetails",component:r,decorators:[S],tags:["autodocs","kyv","beta"],argTypes:{},parameters:{docs:{description:{component:"En kompakt, sammenleggbar detaljkomponent. Etiketten vises i primærfargen med en pil til høyre, og innholdet får en venstrekant når det åpnes. Egnet for korte hjelpetekster, for eksempel mellom et spørsmål og et svaralternativ."}}}},t={args:{label:"Label",children:"The quick brown fox jumps over the lazy dog"},render:a=>e.jsx(r,{...a})},s={args:{label:"Label",defaultOpen:!0,children:"The quick brown fox jumps over the lazy dog"},render:a=>e.jsx(r,{...a})},o={args:{label:"Hvorfor spør vi om dette?",children:"Dette feltet brukes til å avgjøre om saken kan behandles automatisk."},render:a=>{const[l,i]=D.useState(!1);return e.jsx(r,{...a,open:l,onOpenChange:i})}},n={args:{label:"Hvorfor spør vi om dette?",children:""},render:()=>{const[a,l]=D.useState(void 0);return e.jsx("div",{style:{maxWidth:"32rem"},children:e.jsxs(E,{gap:3,children:[e.jsx(d,{style:{fontWeight:"500"},children:"Er tiltaket i samsvar med kommuneplans arealdel eller reguleringsplan?"}),e.jsx(r,{label:"Hvorfor spør vi om dette?",children:e.jsx(d,{"data-size":"sm",style:{margin:0},children:"Myndigheten etter denne loven og kommunen som plan- og bygningsmyndighet skal foreta en effektiv og samordnet behandling av søknader om tillatelse. Tillatelse til tiltak etter denne paragrafen kan ikke gis i strid med vedtatte arealplaner etter plan- og bygningsloven uten etter dispensasjon fra plan- og bygningsmyndigheten."})}),e.jsx(O,{options:[{label:"Ja",value:"ja"},{label:"Nei",value:"nei"}],value:a,onChange:i=>l(i)})]})})}},H=["Default","Open","Controlled","PlacementInRadioGroup"];var p,m,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    children: 'The quick brown fox jumps over the lazy dog'
  },
  render: args => <CompactDetails {...args} />
}`,...(g=(m=t.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var c,u,v;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    defaultOpen: true,
    children: 'The quick brown fox jumps over the lazy dog'
  },
  render: args => <CompactDetails {...args} />
}`,...(v=(u=s.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var h,k,f;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    label: 'Hvorfor spør vi om dette?',
    children: 'Dette feltet brukes til å avgjøre om saken kan behandles automatisk.'
  },
  render: args => {
    const [open, setOpen] = useState(false);
    return <CompactDetails {...args} open={open} onOpenChange={setOpen} />;
  }
}`,...(f=(k=o.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};var b,x,y,j,C;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: 'Hvorfor spør vi om dette?',
    children: ''
  },
  render: () => {
    const [value, setValue] = useState<RadioGroupValueType | undefined>(undefined);
    return <div style={{
      maxWidth: '32rem'
    }}>
        <Surface gap={3}>
          <Paragraph style={{
          fontWeight: '500'
        }}>
            Er tiltaket i samsvar med kommuneplans arealdel eller reguleringsplan?
          </Paragraph>
          <CompactDetails label="Hvorfor spør vi om dette?">
            <Paragraph data-size="sm" style={{
            margin: 0
          }}>
              Myndigheten etter denne loven og kommunen som plan- og bygningsmyndighet skal foreta en effektiv og
              samordnet behandling av søknader om tillatelse. Tillatelse til tiltak etter denne paragrafen kan ikke gis
              i strid med vedtatte arealplaner etter plan- og bygningsloven uten etter dispensasjon fra plan- og
              bygningsmyndigheten.
            </Paragraph>
          </CompactDetails>
          <BorderedRadioGroup options={[{
          label: 'Ja',
          value: 'ja'
        }, {
          label: 'Nei',
          value: 'nei'
        }]} value={value} onChange={v => setValue(v)} />
        </Surface>
      </div>;
  }
}`,...(y=(x=n.parameters)==null?void 0:x.docs)==null?void 0:y.source},description:{story:"Plassert mellom et spørsmål og svaralternativene. Her brukes `BorderedRadioGroup` uten egen `label`,\nog spørsmålet rendres som en egen overskrift slik at `CompactDetails` kan plasseres rett under tittelen,\nmen over radioknappene.",...(C=(j=n.parameters)==null?void 0:j.docs)==null?void 0:C.description}}};export{o as Controlled,t as Default,s as Open,n as PlacementInRadioGroup,H as __namedExportsOrder,F as default};
