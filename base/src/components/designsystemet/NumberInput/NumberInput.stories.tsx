import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberInput, NumberInputProps } from './NumberInput';
import StyrbordDecorator from '../../../../storybook/styrbordDecorator';
import { useEffect, useState } from 'react';
import { Table } from '~/main';

const Wrapper = (props: NumberInputProps & { externallyChanging?: boolean }) => {
  const [value, setValue] = useState<number | undefined | null>(props.value);

  const onChange = (v: number | undefined) => {
    setValue(v);
    props.onChange?.(v);
    console.log('Wrapper onChange', v);
  };

  if (props.externallyChanging) {
    useEffect(() => {
      const interval = setInterval(() => setValue((value ?? 0) + 1), 1000);
      return () => clearInterval(interval);
    }, [value, props.externallyChanging]);
  }

  return <NumberInput {...props} value={value} onChange={onChange} />;
};

const meta = {
  title: 'Komponenter/Skjema/NumberInput',
  component: Wrapper,
  decorators: [StyrbordDecorator],
  tags: ['autodocs', 'ds-override'],
  argTypes: {},
} satisfies Meta<typeof Wrapper>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultArgs: NumberInputProps = {
  onBlur: () => console.log('onBlur'),
  onChange: (value?: number) => console.log(`onChange value: ${value}`),
  value: 0,
  label: 'This is a label',
};

export const Default: Story = {
  args: defaultArgs,
};

export const Decimal: Story = {
  args: {
    ...defaultArgs,
    inputMode: 'decimal',
    suffix: 'm',
  },
};

export const Required: Story = {
  args: {
    ...defaultArgs,
    required: true,
  },
};

export const NullValue: Story = {
  args: {
    ...defaultArgs,
    value: null,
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
    value: undefined,
  },
};

export const WithError: Story = {
  args: {
    ...defaultArgs,
    error: 'error',
  },
};

export const ReadOnly: Story = {
  args: {
    ...defaultArgs,
    error: false,
    readOnly: true,
  },
};

export const Disabled: Story = {
  args: {
    ...defaultArgs,
    error: false,
    disabled: true,
  },
};

export const AlignRight: Story = {
  args: {
    ...defaultArgs,
    align: 'right',
    value: 123,
    suffix: 'kr',
  },
};

export const ExternalChanges: Story = {
  args: {
    ...defaultArgs,
    label: 'Value changes every second, wonky behavior is expected',
    externallyChanging: true,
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
          <Table.HeaderCell>Tiltak</Table.HeaderCell>
          <Table.HeaderCell>Kostnad</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {['Mudring', 'Molo', 'Kai'].map((tiltak) => (
          <Table.Row key={tiltak}>
            <Table.Cell>{tiltak}</Table.Cell>
            <Table.Cell>
              <Wrapper {...args} label={`Kostnad, ${tiltak}`} hideLabel suffix="kr" align="right" />
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
  args: defaultArgs,
};
