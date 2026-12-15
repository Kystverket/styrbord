import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header, HeaderProps } from './Header';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';
import { ApplicationHeaderContext } from './headerContext';
import cat from '@assets/img/cats/Cat 3.jpg';
import {
  Avatar,
  AvatarProvider,
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownList,
  DropdownTrigger,
  DropdownTriggerContext,
  Icon,
  Surface,
} from '~/main';

const meta = {
  title: 'Sideoppsett/Header',
  component: Header,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'kyv'],
  argTypes: {
    logo: {
      control: {
        type: 'object',
      },
    },
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;
const saksbehandlingMeny: HeaderProps = {
  logo: { product: 'Saksbehandling', url: '/' },
  applications: [
    { id: 'sak', name: 'Saksbehandling', icon: 'data_table' },
    { id: 'is', name: 'Ismelding', icon: 'severe_cold' },
    { id: 'hoer', name: 'Høring', icon: 'export_notes' },
    { id: 'dev', name: 'Utvikling', icon: 'anchor' },
  ],
  links: [
    {
      applicationId: 'sak',
      position: 'main',
      label: 'Arbeidsliste',
      url: '#',
    },
    {
      applicationId: 'sak',
      position: 'main',
      label: 'Alle saker',
      url: '#',
    },
    {
      applicationId: 'dev',
      position: 'main',
      label: 'Innsendinger',
      url: '#',
    },
    {
      applicationId: 'dev',
      position: 'main',
      label: 'Tilbakemeldinger',
      url: '#',
    },
    {
      applicationId: 'hoer',
      position: 'main',
      label: 'Høring',
      url: '#',
    },
    {
      applicationId: 'is',
      position: 'main',
      label: 'Ismelding',
      url: '#',
    },
    {
      position: 'main',
      label: 'Saksbehandlere',
      url: '#',
    },
    {
      position: 'profile',
      icon: 'person',
      label: 'Min side',
      url: '#',
    },
  ],
  profile: {
    name: 'Ola Nordmann',
    department: 'Hav- og kystforvaltning',
  },
  logoutHandler: () => alert('Logger ut'),
};

export const Saksbehandling: Story = {
  args: saksbehandlingMeny,
  decorators: [
    (Story) => (
      <div style={{ marginBottom: '150px' }}>
        <ApplicationHeaderContext.Provider value={{ applicationId: 'sak' }}>
          <Story />
        </ApplicationHeaderContext.Provider>
      </div>
    ),
  ],
};

export const SaksbehandlingAnnenApplikasjon: Story = {
  args: saksbehandlingMeny,
  decorators: [
    (Story) => (
      <div style={{ marginBottom: '150px' }}>
        <ApplicationHeaderContext.Provider value={{ applicationId: 'dev' }}>
          <Story />
        </ApplicationHeaderContext.Provider>
      </div>
    ),
  ],
};

const defaultProps: Story['args'] = {
  logo: { url: '#' },
};

export const Kystverket: Story = {
  args: { ...defaultProps, logo: { ...defaultProps.logo } },
};

export const MedUndertittel: Story = {
  args: { ...defaultProps, logo: { ...defaultProps.logo, title: 'Styrbord' } },
};

export const Datakatalog: Story = {
  args: { ...defaultProps, logo: { ...defaultProps.logo, product: 'Datakatalog' } },
};

export const Fyr: Story = {
  args: { ...defaultProps, logo: { ...defaultProps.logo, product: 'Fyr' } },
};

export const Hais: Story = {
  args: { ...defaultProps, logo: { ...defaultProps.logo, product: 'Historisk AIS' } },
};

export const Pfsa: Story = {
  args: { ...defaultProps, logo: { ...defaultProps.logo, product: 'Maritim Sikring' } },
};

export const Selvbetjening: Story = {
  args: { ...defaultProps, logo: { ...defaultProps.logo, product: 'Selvbetjening' } },
};

export const medProfilOgMenyItems: Story = {
  args: {
    ...defaultProps,
    links: [
      { icon: 'anchor', label: 'Kystverket', url: 'https://kystverket.no' },
      { icon: 'settings', label: 'Settings', url: '#' },
    ],
    profile: {
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning',
    },
    logoutHandler: () => alert('Logger ut'),
  },
  decorators: [
    (Story) => (
      <div style={{ marginBottom: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const medMenyItems: Story = {
  args: {
    ...defaultProps,
    links: [
      { icon: 'anchor', label: 'Kystverket', url: 'https://kystverket.no' },
      { icon: 'settings', label: 'Settings', url: '#' },
    ],
    logoutHandler: () => alert('Logger ut'),
  },
};

export const medProfil: Story = {
  args: {
    ...defaultProps,
    profile: {
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ marginBottom: '150px' }}>
        <Story />
      </div>
    ),
  ],
};

export const medProfilbilde: Story = {
  args: {
    ...defaultProps,
    profile: {
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning',
      image: cat,
    },
  },
  decorators: [
    (Story) => (
      <div style={{ marginBottom: '150px' }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Inside an `AvatarProvider` with `auto`, the header avatar gets a generated color seeded from
 * `profile.id`. With `auto-reserved-seed` set to the same id, the logged-in user keeps a color
 * no one else on the page gets, and looks the same in the header as in the list below.
 */
export const medAvatarProvider: Story = {
  args: {
    ...defaultProps,
    profile: {
      id: 'a3f1c9e2',
      name: 'Ola Nordmann',
      department: 'Hav- og kystforvaltning',
    },
  },
  decorators: [
    (Story) => (
      <AvatarProvider auto="solid" auto-reserved-seed="a3f1c9e2">
        <Story />
        <Surface horizontal gap={2} style={{ marginTop: '150px' }}>
          <Avatar auto-seed="a3f1c9e2" aria-label="Ola Nordmann" tooltip="Ola Nordmann (deg)" />
          {['Kari Nordmann', 'Per Hansen', 'Anne Olsen', 'Lars Berg', 'Ingrid Dahl'].map((name) => (
            <Avatar key={name} aria-label={name} tooltip={name} />
          ))}
        </Surface>
      </AvatarProvider>
    ),
  ],
};

/**
 * Egne handlinger i `slots` ser ut som lenkene i headeren. Språkvelgeren her er Designsystemets
 * `DropdownTrigger` med `variant="tertiary"`, slik mange applikasjoner lager den.
 */
export const MedSprakvelger: Story = {
  args: {
    ...defaultProps,
    links: [
      { label: 'Hjelp', url: '#', position: 'main' },
      { icon: 'login', label: 'Logg inn', url: '#', position: 'main' },
    ],
    slots: {
      postLinks: (
        <DropdownTriggerContext>
          <DropdownTrigger variant="tertiary" aria-label="Velg språk">
            <Icon material="language" size="sm" />
            Bokmål
          </DropdownTrigger>
          <Dropdown placement="bottom-end">
            <DropdownList data-color="neutral">
              {['Bokmål', 'Nynorsk', 'English'].map((language) => (
                <DropdownItem key={language}>
                  <DropdownButton>{language}</DropdownButton>
                </DropdownItem>
              ))}
            </DropdownList>
          </Dropdown>
        </DropdownTriggerContext>
      ),
    },
  },
  decorators: [
    (Story) => (
      <div style={{ marginBottom: '200px' }}>
        <Story />
      </div>
    ),
  ],
};

export const medProfilLenker: Story = {
  args: {
    ...defaultProps,
    links: [
      ...(defaultProps.links || []),
      { position: 'profile', icon: 'anchor', label: 'Kystverket', url: 'https://kystverket.no' },
      { position: 'profile', icon: 'settings', label: 'Settings', url: '#' },
    ],
    profile: {
      name: 'Ola Nordmann',
    },
    logoutHandler: () => alert('Logger ut'),
  },
  decorators: [
    (Story) => (
      <div style={{ marginBottom: '300px' }}>
        <Story />
      </div>
    ),
  ],
};
