import { ToggleGroup, Tooltip, Divider, Paragraph, Button, Icon, Surface } from '~/main';

import type { Meta, StoryFn } from '@storybook/react-vite';
import { useState } from 'react';

export default {
  title: 'Komponenter/Skjema/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs', 'ds-override'],
  decorators: [
    (Story) => (
      /* 80vw since storybook has padding, and does not stop elements from overflowing the x-axis */
      <div style={{ maxWidth: '80vw' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: [
          'Toggle group samler relaterte alternativer. Komponenten består av en gruppe knapper som henger',
          'sammen, der bare én knapp kan velges om gangen.',
          '',
          '[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/toggle-group/overview)',
        ].join('\n'),
      },
      customizations: [
        '- **Dempet standard.** Styrbord bruker `data-color="neutral"` og `variant="secondary"` når du ikke',
        '  setter dem, ikke Designsystemets `primary`. Valgt alternativ får hvit bakgrunn med kantlinje på en lys',
        '  grå gruppe, i stedet for fylt primærfarge. En ToggleGroup står ofte sammen med andre komponenter, for',
        '  eksempel over en liste eller et kart, og skal ikke konkurrere med hovedhandlingen.',
        '- **Sterkere variant ved behov.** Sett `variant="primary"` eller en annen `data-color` når valget er det',
        '  viktigste i visningen.',
        '- Props og `ToggleGroup.Item` er ellers som i Designsystemet.',
      ].join('\n'),
    },
  },
} as Meta;

export const Preview: StoryFn<typeof ToggleGroup> = (args) => {
  return (
    <ToggleGroup {...args}>
      <ToggleGroup.Item value="innboks">Innboks</ToggleGroup.Item>
      <ToggleGroup.Item value="utkast">Utkast</ToggleGroup.Item>
      <ToggleGroup.Item value="arkiv">Arkiv</ToggleGroup.Item>
      <ToggleGroup.Item value="sendt">Sendt</ToggleGroup.Item>
    </ToggleGroup>
  );
};

Preview.args = {
  defaultValue: 'innboks',
  name: 'toggle-group-nuts',
};

export const Variants: StoryFn<typeof ToggleGroup> = () => {
  return (
    <Surface gap={6}>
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
    </Surface>
  );
};

export const IconVariants: StoryFn<typeof ToggleGroup> = () => {
  const iconItems = (
    <>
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
    </>
  );

  return (
    <Surface gap={6}>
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
    </Surface>
  );
};

export const Examples: StoryFn<typeof ToggleGroup> = () => {
  return (
    <Surface gap={6}>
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
    </Surface>
  );
};

export const Sizes: StoryFn<typeof ToggleGroup> = () => {
  return (
    <Surface horizontal gap={12}>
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
    </Surface>
  );
};

export const Controlled: StoryFn<typeof ToggleGroup> = () => {
  const [value, setValue] = useState<string>('utkast');
  return (
    <Surface gap={4}>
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
    </Surface>
  );
};
