import { Tabs, Tooltip, Button, Icon, Surface } from '~/main';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { useState } from 'react';

export default {
  title: 'Komponenter/Navigasjon/Tabs',
  component: Tabs,
  tags: ['autodocs', 'ds-override'],
  parameters: {
    docs: {
      description: {
        component: '[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/tabs/overview)',
      },
    },
  },
} as Meta;

export const Preview: StoryFn<typeof Tabs> = (args) => (
  <Tabs {...args}>
    <Tabs.List>
      <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
      <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
      <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
    </Tabs.List>

    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>
);

Preview.args = {
  defaultValue: 'soknad',
};

export const withButton: StoryFn<typeof Tabs> = (args) => (
  <Tabs {...args}>
    <Surface horizontal justify="between" align="center" width="full" mb={5}>
      <Tabs.List>
        <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
        <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
        <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
      </Tabs.List>
      <Button variant="filled">
        <Icon material="add" />
        Ny sak
      </Button>
    </Surface>

    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>
);

export const withoutUnderline: StoryFn<typeof Tabs> = (args) => (
  <Tabs {...args}>
    <Surface horizontal justify="between" align="center" width="full" mb={5}>
      <Tabs.List>
        <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
        <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
        <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
      </Tabs.List>
      <Button variant="filled">
        <Icon material="add" />
        Ny sak
      </Button>
    </Surface>

    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>
);
withoutUnderline.args = {
  defaultValue: 'soknad',
  underlined: false,
};
export const IconsOnly: StoryFn<typeof Tabs> = () => (
  <Tabs defaultValue="soknad">
    <Tabs.List>
      <Tooltip content="Søknad">
        <Tabs.Tab value="soknad">
          <Icon material="description" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
      <Tooltip content="Dokumenter">
        <Tabs.Tab value="dokumenter">
          <Icon material="folder" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
      <Tooltip content="Historikk">
        <Tabs.Tab value="historikk">
          <Icon material="history" aria-hidden />
        </Tabs.Tab>
      </Tooltip>
    </Tabs.List>
    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>
);

export const IconsWithText: StoryFn<typeof Tabs> = () => (
  <Tabs defaultValue="soknad">
    <Tabs.List>
      <Tabs.Tab value="soknad">
        <Icon material="description" aria-hidden />
        Søknad
      </Tabs.Tab>
      <Tabs.Tab value="dokumenter">
        <Icon material="folder" aria-hidden />
        Dokumenter
      </Tabs.Tab>
      <Tabs.Tab value="historikk">
        <Icon material="history" aria-hidden />
        Historikk
      </Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
    <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
    <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
  </Tabs>
);

export const Controlled: StoryFn<typeof Tabs> = () => {
  const [value, setValue] = useState('soknad');

  return (
    <>
      <Button data-size="sm" onClick={() => setValue('historikk')}>
        Vis historikk
      </Button>
      <br />
      <Tabs value={value} onChange={setValue}>
        <Tabs.List>
          <Tabs.Tab value="soknad">Søknad</Tabs.Tab>
          <Tabs.Tab value="dokumenter">Dokumenter</Tabs.Tab>
          <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="soknad">Opplysningene søkeren har fylt ut.</Tabs.Panel>
        <Tabs.Panel value="dokumenter">Vedlegg og brev i saken.</Tabs.Panel>
        <Tabs.Panel value="historikk">Hva som er gjort i saken, og av hvem.</Tabs.Panel>
      </Tabs>
    </>
  );
};
