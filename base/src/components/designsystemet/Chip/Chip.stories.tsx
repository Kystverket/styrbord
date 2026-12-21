import { Surface, Chip, ChipButtonProps } from '~/main';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { styrbordPaletteColors, styrbordSemanticColors } from '@kystverket/styrbord-tokens/colors';

type ChipColor = NonNullable<ChipButtonProps['data-color']>;

const chipColors: ChipColor[] = [...styrbordSemanticColors, ...styrbordPaletteColors];

const meta = {
  title: 'Komponenter/Skjema/Chip',
  component: Chip.Radio,
  tags: ['autodocs', 'ds-override'],
  parameters: {
    customStyles: { display: 'flex', gap: 'var(--ds-size-2)' },
    docs: {
      description: {
        component: '[Dokumentasjon fra Designsystemet](https://designsystemet.no/no/components/docs/chip/overview)',
      },
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof Chip.Radio>;

export const Preview: Story = {
  render: (args) => <Chip.Radio {...args}>Nynorsk</Chip.Radio>,
  args: {
    name: 'preview',
    value: 'nynorsk',
    defaultChecked: true,
  },
};

export const Types: Story = {
  render: () => (
    <Surface gap={4} align="start">
      <Chip.Radio name="types" value="radio" defaultChecked>
        Radio
      </Chip.Radio>
      <Chip.Checkbox name="types-checkbox" value="checkbox" defaultChecked>
        Checkbox
      </Chip.Checkbox>
      <Chip.Removable aria-label="Slett Removable">Removable</Chip.Removable>
      <Chip.Button>Button</Chip.Button>
    </Surface>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Surface gap={2}>
      <Chip.Radio data-size="sm" name="sizes" value="sm" defaultChecked>
        Nynorsk SM
      </Chip.Radio>
      <Chip.Radio data-size="md" name="sizes" value="md">
        Nynorsk MD
      </Chip.Radio>
      <Chip.Radio data-size="lg" name="sizes" value="lg">
        Nynorsk LG
      </Chip.Radio>
    </Surface>
  ),
};

export const Colors: Story = {
  render: () => (
    <Surface gap={2}>
      {chipColors.map((color) => (
        <Chip.Checkbox key={color} data-color={color} name="colors" value={color} defaultChecked>
          {color}
        </Chip.Checkbox>
      ))}
    </Surface>
  ),
  parameters: {
    customStyles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--ds-size-2)',
      width: '100%',
    },
  },
};

export const Checkbox = {
  render: (args) => <Chip.Checkbox {...args}>Nynorsk</Chip.Checkbox>,
} satisfies StoryObj<typeof Chip.Checkbox>;

export const Removable = {
  render: (args) => <Chip.Removable {...args}>Norge</Chip.Removable>,
  args: {
    'aria-label': 'Slett Norge',
  },
} satisfies StoryObj<typeof Chip.Removable>;

export const Button = {
  render: (args) => <Chip.Button {...args}>Tøm alle filtre</Chip.Button>,
  parameters: {
    customStyles: {
      flexWrap: 'wrap',
      justifyContent: 'center',
    },
  },
} satisfies StoryObj<typeof Chip.Button>;

/**
 * Valgt chip har tykkere tekst, men samme bredde: chipen holder av plassen. Tekst og variabler kan
 * blandes (`Kategori: {navn}`). Ikoner, tall og `Badge` hører ikke hjemme i en chip.
 */
export const ValgtHolderBredden: Story = {
  render: () => {
    const kategorier = ['Fisk', 'Skalldyr', 'Tang'];
    return (
      <Surface horizontal gap={2}>
        {kategorier.map((navn, i) => (
          <Chip.Checkbox key={navn} name="kategori" value={navn} defaultChecked={i === 0}>
            Kategori: {navn}
          </Chip.Checkbox>
        ))}
      </Surface>
    );
  },
};
