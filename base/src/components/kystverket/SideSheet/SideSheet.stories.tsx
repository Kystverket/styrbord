import type { Meta, StoryFn } from '@storybook/react-vite';
import { useState } from 'react';
import { SideSheetButtons } from '~/components/kystverket/SideSheet/Buttons/SideSheetButtons';
import { Button, Icon, Paragraph, SideSheet, Tabs, Tooltip } from '~/main';

export default {
  title: 'Komponenter/Dialoger og popovere/SideSheet',
  component: SideSheet,

  tags: ['autodocs', 'beta'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: { type: 'code' },
      description: {
        component: `NB: Anbefales å åpne stories direkte, da det kan bli scroll issues ellers

### Context under panseret

SideSheet består av to uavhengige context-systemer - ingen av dem krever at du bruker context direkte, begge virker bare ut fra hvor du plasserer komponenten i treet:

- **\`<SideSheet.Layout>\`** pakker inn hovedinnholdet på siden *og* \`<SideSheet>\` som flex-søsken (se \`PageContent\` under). Kun nødvendig ved \`pinnable\` eller \`defaultPinned\` - det er det som lar det pinnede panelet dytte hovedinnholdet til side via native \`position: sticky\` + \`flex-shrink: 0\`. Rene overlay-paneler (uten pinning) trenger den ikke. Glemmer du den, varsler en console-warning.
- **\`<SideSheet.Buttons>\`** kan rendres hvor som helst inni en \`<SideSheet>\`s \`children\` - f.eks. betinget per "side" (se *Tilbakeknapp*-storyen). Innholdet havner alltid i panelets faste footer, uansett hvor i JSX-en det er deklarert, så footer-knapper kan ligge rett ved innholdet de virker på.`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ height: '40rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SideSheet>;

function PageContent({ onOpen }: Readonly<{ onOpen: () => void }>) {
  return (
    <div style={{ padding: '2rem', flex: 1, minWidth: 0 }}>
      <Paragraph style={{ marginBottom: '1rem' }}>
        This is the main page content. When the SideSheet is pinned it repositions itself to sit beside it. This text is
        just extra long to test the wrapping when the element is overlayed or not
      </Paragraph>
      <Button onClick={onOpen}>Open SideSheet</Button>
    </div>
  );
}

export const Default: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading">
        <Paragraph>Side sheet content goes here.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>
  );
};
Default.args = { size: 'sm' };

export const OpenInNewWindow: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        title="Heading"
        headerAction={
          <Tooltip content="Åpne i ny fane" placement="bottom">
            <Button
              variant="ghost"
              color="neutral"
              size="sm"
              icon
              aria-label="Åpne i ny fane"
              onClick={() => window.open('https://vg.no', '_blank', 'noopener,noreferrer')}
            >
              <Icon material="open_in_new" size="md" />
            </Button>
          </Tooltip>
        }
      >
        <Paragraph>Side sheet content with an "open in new window" action in the header.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>
  );
};
OpenInNewWindow.storyName = 'Åpne i nytt vindu';

export const WithBackButton: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState<'page1' | 'page2'>('page1');

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent
        onOpen={() => {
          setPage('page1');
          setOpen(true);
        }}
      />
      <SideSheet
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        title={page === 'page2' ? 'Heading to Page 2' : 'Heading'}
        showBackButton={page === 'page2'}
        onBack={() => setPage('page1')}
      >
        {page === 'page1' ? (
          <>
            <Paragraph>Page 1</Paragraph>
            <SideSheet.Buttons>
              <Button variant="filled" onClick={() => setPage('page2')}>
                Next page
              </Button>
            </SideSheet.Buttons>
          </>
        ) : (
          <>
            <Paragraph>Page 2. Use the back button in the header or footer to return.</Paragraph>
            <SideSheet.Buttons>
              <Button onClick={() => setPage('page1')}>Back</Button>
            </SideSheet.Buttons>
          </>
        )}
      </SideSheet>
    </SideSheet.Layout>
  );
};
WithBackButton.storyName = 'Tilbakeknapp';

export const WithActionsScrollbarDividers: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading">
        {Array.from({ length: 20 }, (_, i) => (
          <Paragraph key={i}>Content row {i + 1} - scroll to see all rows.</Paragraph>
        ))}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>
  );
};
WithActionsScrollbarDividers.storyName = 'Buttons, scrollbar og dividers';

export const Pinnable: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading" pinnable defaultPinned={false}>
        {Array.from({ length: 20 }, (_, i) => (
          <Paragraph key={i}>
            Content row {i + 1} - klikk pin-ikonet for å feste panelet ved siden av innholdet.
          </Paragraph>
        ))}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>
  );
};
Pinnable.storyName = 'Pinnbar (overlay ↔ push)';

export const Resizable: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(true);
  const [pinned, setPinned] = useState(true);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        title="Justerbar bredde"
        pinnable
        pinned={pinned}
        onPinnedChange={setPinned}
      >
        <Paragraph>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur.
        </Paragraph>
        <Paragraph>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem
          aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </Paragraph>
        <Paragraph style={{ marginTop: '2rem' }}>
          Dra i kanten mot innholdet for å endre bredden, eller fokuser den med Tab og bruk piltastene (hold Shift for
          større steg). Dobbeltklikk på kanten for å gå tilbake til <code>size</code>.
        </Paragraph>
      </SideSheet>
    </SideSheet.Layout>
  );
};
Resizable.storyName = 'Justerbar bredde';
Resizable.args = { allowResize: true };

export const ResizableInWrapper: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(true);
  const [pinned, setPinned] = useState(true);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      {/* The app's own cell around the sheet, e.g. a slot the sheet is portalled into. It is
          exactly as wide as the sheet, so the bounds are measured on SideSheet.Layout instead. */}
      <div style={{ display: 'flex', flexShrink: 0 }}>
        <SideSheet
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          title="Grenser for bredde"
          pinnable
          pinned={pinned}
          onPinnedChange={setPinned}
        >
          <Paragraph>
            Panelet ligger i en egen celle inne i <code>SideSheet.Layout</code>, og har{' '}
            <code>minWidth=&#123;400&#125;</code> og <code>maxWidth=&#123;800&#125;</code>. Det kan dras mellom 400 og
            800 px, men aldri bredere enn 80 % av layouten.
          </Paragraph>
        </SideSheet>
      </div>
    </SideSheet.Layout>
  );
};
ResizableInWrapper.storyName = 'Justerbar bredde med grenser';
ResizableInWrapper.args = { allowResize: true, minWidth: 400, maxWidth: 800 };

export const LeftPlacement: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <SideSheet
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        title="Left panel"
        placement="left"
        pinnable
        defaultPinned={false}
      >
        <Paragraph>Left panel content.</Paragraph>
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
      <PageContent onOpen={() => setOpen(true)} />
    </SideSheet.Layout>
  );
};
LeftPlacement.storyName = 'Venstre plassering';

export const SmallSize: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);
  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="sm (400px)" size="sm">
        <Paragraph>Small side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>
  );
};
SmallSize.storyName = 'Størrelse: sm';

export const LargeSize: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);
  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="lg (800px)" size="lg">
        <Paragraph>Large side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>
  );
};
LargeSize.storyName = 'Størrelse: lg';

export const HalfWidth: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);
  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="50% width" size="50%">
        <Paragraph>Half-width side sheet.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>
  );
};
HalfWidth.storyName = 'Størrelse: 50%';

export const PinnedWithContent: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(true);
  const [pinned, setPinned] = useState(true);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        title="Pinned with content"
        pinnable
        pinned={pinned}
        onPinnedChange={setPinned}
        headerDivider
        footerDivider
      >
        {Array.from({ length: 25 }, (_, i) => (
          <Paragraph key={i}>
            Rad {i + 1} - Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati
            assumenda odio
          </Paragraph>
        ))}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>
  );
};
PinnedWithContent.storyName = 'Pinned';

export const NoBackdrop: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);
  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Ingen bakgrunn" backdrop={false}>
        <Paragraph>Overlay without backdrop dimming.</Paragraph>
      </SideSheet>
    </SideSheet.Layout>
  );
};
NoBackdrop.storyName = 'Overlay uten bakgrunn';

export const TwoSheets: StoryFn<typeof SideSheet> = () => {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [leftPinned, setLeftPinned] = useState(true);
  const [rightPinned, setRightPinned] = useState(true);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      {/* Venstre side */}
      <SideSheet
        open={leftOpen}
        onClose={() => setLeftOpen(false)}
        title="Navigasjon"
        placement="left"
        size="sm"
        pinnable
        pinned={leftPinned}
        onPinnedChange={setLeftPinned}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <Paragraph key={i}>Navigasjonsrad {i + 1}</Paragraph>
        ))}
      </SideSheet>

      {/* Midtinnhold */}
      <div style={{ flex: 1, minWidth: 0, padding: '2rem', overflow: 'auto' }}>
        <Paragraph style={{ marginBottom: '1rem' }}>
          Midtinnhold. Begge sidepanelene kan åpnes og festes på hver sin side.
        </Paragraph>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {!leftOpen && <Button onClick={() => setLeftOpen(true)}>Åpne venstre panel</Button>}
          {!rightOpen && <Button onClick={() => setRightOpen(true)}>Åpne høyre panel</Button>}
        </div>
      </div>

      {/* Høyre side */}
      <SideSheet
        open={rightOpen}
        onClose={() => setRightOpen(false)}
        title="Detaljer"
        placement="right"
        size="sm"
        pinnable
        pinned={rightPinned}
        onPinnedChange={setRightPinned}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <Paragraph key={i}>Detaljrad {i + 1}</Paragraph>
        ))}
        <SideSheet.Buttons>
          <Button variant="filled" onClick={() => setRightOpen(false)}>
            Lagre
          </Button>
          <Button variant="outline" onClick={() => setRightOpen(false)}>
            Avbryt
          </Button>
        </SideSheet.Buttons>
      </SideSheet>
    </SideSheet.Layout>
  );
};
TwoSheets.storyName = 'To paneler (venstre + høyre)';

export const WithTabs: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <SideSheet.Layout style={{ height: '100%' }}>
      <PageContent onOpen={() => setOpen(true)} />
      <SideSheet {...args} open={open} onClose={() => setOpen(false)} title="Heading" headerDivider={false}>
        <div style={{ marginTop: 'calc(-1 * var(--ds-size-7))' }}>
          <Tabs defaultValue="info">
            <Tabs.List>
              <Tabs.Tab value="info">Info</Tabs.Tab>
              <Tabs.Tab value="details">Detaljer</Tabs.Tab>
              <Tabs.Tab value="history">Historikk</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="info">
              <Paragraph>
                Her vises generell informasjon om objektet. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Paragraph>
              <Paragraph>
                Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
              </Paragraph>
            </Tabs.Panel>
            <Tabs.Panel value="details">
              <Paragraph>Her vises detaljert informasjon om objektet.</Paragraph>
              <Paragraph>
                Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit
                neque, auctor sit amet aliquam vel.
              </Paragraph>
            </Tabs.Panel>
            <Tabs.Panel value="history">
              <Paragraph>Endringshistorikk for objektet.</Paragraph>
              {Array.from({ length: 5 }, (_, i) => (
                <Paragraph key={i}>
                  {new Date(2025, 11 - i, 10 - i).toLocaleDateString('nb-NO')} — Endring {i + 1}
                </Paragraph>
              ))}
            </Tabs.Panel>
          </Tabs>
        </div>
      </SideSheet>
    </SideSheet.Layout>
  );
};
WithTabs.storyName = 'Med Tabs';

const TOPBAR_HEIGHT = 64;
const FOOTER_HEIGHT = 56;

export const WithTopbarAndFooter: StoryFn<typeof SideSheet> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    // Plain position: sticky (see SideSheet.module.css) confined to SideSheet.Layout's own box
    // (Layout doesn't clip overflow, so native sticky containment works) - no offset props,
    // no measurement JS. The panel sticks while scrolling through Layout, and releases before
    // reaching the footer since that's outside Layout's box.
    <>
      <header
        style={{
          height: TOPBAR_HEIGHT,
          display: 'flex',
          alignItems: 'center',
          padding: '0 1rem',
          background: 'var(--ds-color-accent-base-default, #1e3a5f)',
          color: '#fff',
        }}
      >
        Topbar (normal i dokumentet, {TOPBAR_HEIGHT}px)
      </header>

      <SideSheet.Layout style={{ height: '100%' }}>
        <PageContent onOpen={() => setOpen(true)} />
        <SideSheet pinnable {...args} open={open} onClose={() => setOpen(false)} title="Heading">
          {Array.from({ length: 100 }, (_, i) => (
            <Paragraph key={i}>Content row {i + 1} - scroll for å se dem alle.</Paragraph>
          ))}
          <SideSheetButtons>
            <Button>Click me!</Button>
          </SideSheetButtons>
        </SideSheet>
      </SideSheet.Layout>

      <footer
        style={{
          height: FOOTER_HEIGHT,
          display: 'flex',
          alignItems: 'center',
          padding: '0 1rem',
          background: 'var(--ds-color-neutral-surface-hover, #eee)',
        }}
      >
        Footer (normal i dokumentet, {FOOTER_HEIGHT}px)
      </footer>
    </>
  );
};
WithTopbarAndFooter.storyName = 'Med topbar og footer (sticky)';
