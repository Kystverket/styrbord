var E=Object.defineProperty;var n=(e,r)=>E(e,"name",{value:r,configurable:!0});import{S as O,bk as s,r as S,j as a,d as P,P as p,at as T}from"./iframe-DwzMgrHu.js";import"./preload-helper-WZGGo0DI.js";const z={title:"Komponenter/Datavisning/CompactDetails",component:s,decorators:[O],tags:["autodocs","kyv","beta"],argTypes:{},parameters:{docs:{description:{component:"En kompakt, sammenleggbar detaljkomponent. Etiketten vises i primærfargen med en pil til høyre, og innholdet får en venstrekant når det åpnes. Egnet for korte hjelpetekster, for eksempel mellom et spørsmål og et svaralternativ."}}}},o={args:{label:"Label",children:"The quick brown fox jumps over the lazy dog"},render:n(e=>a.jsx(s,{...e}),"render")},l={args:{label:"Label",defaultOpen:!0,children:"The quick brown fox jumps over the lazy dog"},render:n(e=>a.jsx(s,{...e}),"render")},i={args:{label:"Hvorfor spør vi om dette?",children:"Dette feltet brukes til å avgjøre om saken kan behandles automatisk."},render:n(e=>{const[r,d]=S.useState(!1);return a.jsx(s,{...e,open:r,onOpenChange:d})},"render")},t={args:{label:"Hvorfor spør vi om dette?",children:""},render:n(()=>{const[e,r]=S.useState(void 0);return a.jsx("div",{style:{maxWidth:"32rem"},children:a.jsxs(P,{gap:3,children:[a.jsx(p,{style:{fontWeight:"500"},children:"Er tiltaket i samsvar med kommuneplans arealdel eller reguleringsplan?"}),a.jsx(s,{label:"Hvorfor spør vi om dette?",children:a.jsx(p,{"data-size":"sm",style:{margin:0},children:"Myndigheten etter denne loven og kommunen som plan- og bygningsmyndighet skal foreta en effektiv og samordnet behandling av søknader om tillatelse. Tillatelse til tiltak etter denne paragrafen kan ikke gis i strid med vedtatte arealplaner etter plan- og bygningsloven uten etter dispensasjon fra plan- og bygningsmyndigheten."})}),a.jsx(T,{options:[{label:"Ja",value:"ja"},{label:"Nei",value:"nei"}],value:e,onChange:n(d=>r(d),"onChange")})]})})},"render")},G=["Default","Open","Controlled","PlacementInRadioGroup"];var m,g,c;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    children: 'The quick brown fox jumps over the lazy dog'
  },
  render: args => <CompactDetails {...args} />
}`,...(c=(g=o.parameters)==null?void 0:g.docs)==null?void 0:c.source}}};var u,v,h;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    defaultOpen: true,
    children: 'The quick brown fox jumps over the lazy dog'
  },
  render: args => <CompactDetails {...args} />
}`,...(h=(v=l.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var k,f,b;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: 'Hvorfor spør vi om dette?',
    children: 'Dette feltet brukes til å avgjøre om saken kan behandles automatisk.'
  },
  render: args => {
    const [open, setOpen] = useState(false);
    return <CompactDetails {...args} open={open} onOpenChange={setOpen} />;
  }
}`,...(b=(f=i.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var x,y,j,C,D;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(j=(y=t.parameters)==null?void 0:y.docs)==null?void 0:j.source},description:{story:"Plassert mellom et spørsmål og svaralternativene. Her brukes `BorderedRadioGroup` uten egen `label`,\nog spørsmålet rendres som en egen overskrift slik at `CompactDetails` kan plasseres rett under tittelen,\nmen over radioknappene.",...(D=(C=t.parameters)==null?void 0:C.docs)==null?void 0:D.description}}};export{i as Controlled,o as Default,l as Open,t as PlacementInRadioGroup,G as __namedExportsOrder,z as default};
