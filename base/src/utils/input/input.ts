import type { ReactNode } from 'react';
import styles from './input.module.css';

export type InputSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'fit' | 'full';

export const inputWidthClass = (size: InputSize) => {
  switch (size) {
    case '2xs':
      return styles.sizeXxs;
    case 'xs':
      return styles.sizeXs;
    case 'sm':
      return styles.sizeSm;
    case 'md':
      return styles.sizeMd;
    case 'lg':
      return styles.sizeLg;
    case 'full':
      return styles.sizeFull;
    case 'fit':
      return styles.sizeFit;
  }
};

export const hideLabelClass = (hideLabel: boolean | undefined) => (hideLabel ? styles.hideLabel : undefined);

/**
 * Designsystemets `Textfield` krever i typene nøyaktig én av `label`, `aria-label` og `aria-labelledby`. Styrbords
 * felt tillater dem sammen (aria-propsene vinner når navnet beregnes), så de samles og typen snevres inn her.
 */
export const textfieldLabelProps = (
  label: ReactNode,
  ariaLabel: string | undefined,
  ariaLabelledBy: string | undefined,
) => ({ label, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy }) as { label: ReactNode };
