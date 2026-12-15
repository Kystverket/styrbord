import {
  ToggleGroup as DSToggleGroup,
  ToggleGroupItem,
  type ToggleGroupProps as DSToggleGroupProps,
} from '@digdir/designsystemet-react';
import { forwardRef } from 'react';

export type ToggleGroupProps = DSToggleGroupProps;

/**
 * Designsystemet's ToggleGroup with a quieter default: `data-color="neutral"` and
 * `variant="secondary"`. A toggle group usually sits next to other components and
 * should not be the strongest call to action on the page. Both can still be set.
 */
const ToggleGroupRoot = forwardRef<HTMLFieldSetElement, ToggleGroupProps>(function ToggleGroup(
  { 'data-color': color = 'neutral', variant = 'secondary', ...props },
  ref,
) {
  return <DSToggleGroup ref={ref} data-color={color} variant={variant} {...props} />;
});

type ToggleGroupComponent = typeof ToggleGroupRoot & {
  Item: typeof ToggleGroupItem;
};

export const ToggleGroup = Object.assign(ToggleGroupRoot, {
  Item: ToggleGroupItem,
}) as ToggleGroupComponent;
