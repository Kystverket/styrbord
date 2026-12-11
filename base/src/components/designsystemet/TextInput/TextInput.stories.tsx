import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextInput, TextInputProps } from './TextInput';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';
import { Surface, Table } from '~/main';

const meta = {
  title: 'Komponenter/Skjema/TextInput',
  component: TextInput,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'ds-override'],
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component:
          '[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/textfield/overview)',
      },
    },
  },
} satisfies Meta<typeof TextInput>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultArgs: TextInputProps = {
  onBlur: () => console.log('onBlur'),
  onChange: (value: string) => console.log(`onChange value: ${value}`),
  value: '',
  label: 'This is a label',
  description: 'This is a description',
};

export const Default: Story = {
  args: defaultArgs,
};

export const Required: Story = {
  args: {
    ...defaultArgs,
    required: true,
  },
};

export const Optional: Story = {
  args: {
    ...defaultArgs,
    optional: true,
  },
};

export const OptionalText: Story = {
  args: {
    ...defaultArgs,
    optional: 'Spesialtilpasset verdi',
  },
};

export const WithPlaceholder: Story = {
  args: {
    ...defaultArgs,
    placeholder: 'placeholder',
  },
};

export const WithError: Story = {
  args: {
    ...defaultArgs,
    error: 'error',
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    ...defaultArgs,
    readOnly: true,
  },
};

export const Loading: Story = {
  args: {
    ...defaultArgs,
    loading: true,
  },
};

/**
 * Optional, required and plain side by side, top-aligned, so any height difference in the label row shows.
 *
 * For obligatoriske felter som ønskes markert med tag, bruker man “warning”-variant.
 */
export const LabelSizes: Story = {
  render: (args) => (
    <Surface horizontal gap={4} align="start">
      <TextInput {...args} label="Optional" optional />
      <TextInput {...args} label="Required" required />
      <TextInput {...args} label="Required with text" required="Påkrevd" />
      <TextInput {...args} label="Plain" />
      <TextInput {...args} label="Read only" readOnly />
      <TextInput {...args} label="Disabled" disabled />
    </Surface>
  ),
  args: {
    ...defaultArgs,
    description: undefined,
  },
};

/**
 * `hideLabel` skjuler labelen visuelt, men den leses fortsatt opp og er koblet til feltet. Bruk det når
 * ledeteksten står et annet sted, her i kolonneoverskriften. Gi hver rad en label som skiller den fra de andre.
 */
export const HideLabel: Story = {
  render: (args) => (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Eiendom</Table.HeaderCell>
          <Table.HeaderCell>Gårdsnummer</Table.HeaderCell>
          <Table.HeaderCell>Bruksnummer</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {['Kaia', 'Moloen'].map((eiendom) => (
          <Table.Row key={eiendom}>
            <Table.Cell>{eiendom}</Table.Cell>
            <Table.Cell>
              <TextInput {...args} label={`Gårdsnummer, ${eiendom}`} hideLabel inputMode="numeric" />
            </Table.Cell>
            <Table.Cell>
              <TextInput {...args} label={`Bruksnummer, ${eiendom}`} hideLabel inputMode="numeric" />
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
  args: {
    ...defaultArgs,
    description: undefined,
  },
};
