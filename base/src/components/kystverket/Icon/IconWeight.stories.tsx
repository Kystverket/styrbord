import { Tabs, Button, Icon, Tag, Paragraph } from '~/main';
import type { Meta, StoryFn } from '@storybook/react-vite';

export default {
  title: 'Verktøy/Test: ikonvekt',
} as Meta;

const sizes = ['sm', 'md', 'lg'] as const;

export const Sammenligning: StoryFn = () => (
  <div style={{ display: 'grid', gap: 'var(--ds-size-8)' }}>
    {sizes.map((size) => (
      <section key={size} data-size={size} style={{ display: 'grid', gap: 'var(--ds-size-4)' }}>
        <Paragraph>
          <strong>{size}</strong>
        </Paragraph>
        <Tabs defaultValue="soknad">
          <Tabs.List>
            <Tabs.Tab value="soknad">
              <Icon material="description" />
              Søknad
            </Tabs.Tab>
            <Tabs.Tab value="dokumenter">
              <Icon material="folder" />
              Dokumenter
            </Tabs.Tab>
            <Tabs.Tab value="historikk">
              <Icon material="history" />
              Historikk
            </Tabs.Tab>
          </Tabs.List>
        </Tabs>
        <div style={{ display: 'flex', gap: 'var(--ds-size-2)', flexWrap: 'wrap' }}>
          <Button variant="filled" size={size}>
            <Icon material="file_save" />
            Lagre
          </Button>
          <Button variant="outline" size={size}>
            <Icon material="add" />
            Legg til
          </Button>
          <Button variant="ghost" size={size}>
            <Icon material="edit" />
            Rediger
          </Button>
          <Button variant="outline" size={size} aria-label="Slett">
            <Icon material="delete" />
          </Button>
          <Button variant="ghost" size={size} aria-label="Flere valg">
            <Icon material="more_vert" />
          </Button>
        </div>
        <div style={{ display: 'flex', gap: 'var(--ds-size-2)', flexWrap: 'wrap' }}>
          <Tag icon="check_circle">Godkjent</Tag>
          <Tag icon="calendar_month">12. desember</Tag>
          <Tag icon="anchor">Havn</Tag>
        </div>
      </section>
    ))}
  </div>
);
