import type { ReactElement } from 'react';
import type { BorderedGroupProps } from '../BorderedToggleGroup/borderedGroup.types';
import type { IconId } from '../Icon/icon.types';

export type RadioCardValue = string | boolean | number;

export type RadioCardOption = {
  /** The text on the card. It is the radio button's accessible name. */
  label: string;
  value: RadioCardValue;
  /** Extra text under the label. Read as part of the name, so keep it short. */
  description?: string;
  /**
   * A Material Symbols icon id, or your own element (an image, an SVG). The icon is decorative and hidden
   * from screen readers, so the label alone must say what the card means.
   */
  icon?: IconId | ReactElement;
  disabled?: boolean;
};

export type RadioCardGroupProps = BorderedGroupProps & {
  value?: RadioCardValue;
  options: RadioCardOption[];
  onChange?: (value: RadioCardValue) => void;
  /** The radio buttons' `name`. Defaults to `id`, or a generated id. */
  name?: string;
};
