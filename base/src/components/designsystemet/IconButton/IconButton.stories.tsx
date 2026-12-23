import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';
import { Icon, Surface } from '~/main';

const meta = {
  title: 'Komponenter/Handlinger/IconButton',
  component: IconButton,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'kyv'],
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component: '[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/button/overview)',
      },
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'filled',
    'aria-label': 'Lagre',
    children: <Icon material="file_save" />,
  },
};

export const Small: Story = {
  args: {
    variant: 'filled',
    size: 'sm',
    'aria-label': 'Lagre',
    children: <Icon material="file_save" />,
  },
};

export const Medium: Story = {
  args: {
    variant: 'filled',
    size: 'md',
    'aria-label': 'Lagre',
    children: <Icon material="file_save" />,
  },
};

export const Large: Story = {
  args: {
    variant: 'filled',
    size: 'lg',
    'aria-label': 'Lagre',
    children: <Icon material="file_save" />,
  },
};

export const WithTooltip: Story = {
  args: {
    variant: 'filled',
    'aria-label': 'Lagre',
    tooltip: 'Lagre',
    children: <Icon material="file_save" />,
  },
};

export const Neutral: Story = {
  name: 'Nøytrale ikonknapper',
  args: {
    'aria-label': 'Lukk panel',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Ikonknapper er som oftest `ghost` og nøytrale. Lukkeknappen har et `aria-label` som sier hva som ' +
          'lukkes. På en farget flate kan ikonknappen følge flatens fargeskala, slik krysset i `Alert` gjør.',
      },
    },
  },
  render: () => (
    <Surface horizontal gap={2} align="center">
      <IconButton variant="ghost" data-color="neutral" aria-label="Lukk panel">
        <Icon material="close" />
      </IconButton>
      <IconButton variant="ghost" data-color="neutral" aria-label="Flere valg">
        <Icon material="more_vert" />
      </IconButton>
      <IconButton variant="outline" data-color="neutral" aria-label="Rediger">
        <Icon material="edit" />
      </IconButton>
      <IconButton variant="outline" data-color="neutral" aria-label="Last ned">
        <Icon material="download" />
      </IconButton>
    </Surface>
  ),
};
