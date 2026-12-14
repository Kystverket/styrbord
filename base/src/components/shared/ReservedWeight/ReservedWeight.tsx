import { Children, type ReactNode } from 'react';
import classes from './ReservedWeight.module.css';

/**
 * Pakker tekst-barn slik at de holder av bredden for en tykkere vekt, så elementet ikke flytter
 * seg når vekten byttes (f.eks. valgt/ikke valgt). Vekten det holdes av for settes med
 * `--kyv-reserved-weight` på komponenten (standard `--ds-font-weight-medium`). Ikoner og andre
 * elementer sendes videre som de er.
 */
export const reserveWeight = (children: ReactNode): ReactNode =>
  Children.map(children, (child) =>
    (typeof child === 'string' && child.trim() !== '') || typeof child === 'number' ? (
      <span className={classes.reserved} data-label={child}>
        <span className={classes.text}>{child}</span>
      </span>
    ) : (
      child
    ),
  );
