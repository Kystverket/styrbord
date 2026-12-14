import {
  ChipButton,
  ChipCheckbox as DsChipCheckbox,
  ChipRadio as DsChipRadio,
  ChipRemovable,
  type ChipCheckboxProps,
  type ChipRadioProps,
} from '@digdir/designsystemet-react';
import { forwardRef } from 'react';
import { reserveWeight } from '../../shared/ReservedWeight/ReservedWeight';

/*
 * Valgt chip har mørk bakgrunn og tykkere tekst (500) enn en chip som ikke er valgt (300), se
 * Chip.override.scss. Checkbox og Radio holder av bredden for den tykke teksten, så chipen ikke
 * endrer bredde når den velges. Button og Removable bytter aldri vekt, og er Designsystemets egne.
 */

export const ChipCheckbox = forwardRef<HTMLLabelElement, ChipCheckboxProps>(function StyrbordChipCheckbox(
  { asChild, children, ...props },
  ref,
) {
  return (
    <DsChipCheckbox ref={ref} asChild={asChild} {...props}>
      {asChild ? children : reserveWeight(children)}
    </DsChipCheckbox>
  );
});
ChipCheckbox.displayName = 'Chip.Checkbox';

export const ChipRadio = forwardRef<HTMLLabelElement, ChipRadioProps>(function StyrbordChipRadio(
  { asChild, children, ...props },
  ref,
) {
  return (
    <DsChipRadio ref={ref} asChild={asChild} {...props}>
      {asChild ? children : reserveWeight(children)}
    </DsChipRadio>
  );
});
ChipRadio.displayName = 'Chip.Radio';

export const Chip = {
  Button: ChipButton,
  Checkbox: ChipCheckbox,
  Radio: ChipRadio,
  Removable: ChipRemovable,
};

export { ChipButton, ChipRemovable };
