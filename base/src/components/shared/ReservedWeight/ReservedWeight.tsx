import { Children, Fragment, type ReactNode } from 'react';
import classes from './ReservedWeight.module.css';

/**
 * Pakker tekst-barn slik at de holder av bredden for en tykkere vekt, så elementet ikke flytter
 * seg når vekten byttes (f.eks. valgt/ikke valgt). Vekten det holdes av for settes med
 * `--kyv-reserved-weight` på komponenten (standard `--ds-font-weight-medium`). Ikoner og andre
 * elementer sendes videre som de er.
 *
 * Tekstbiter som står ved siden av hverandre (`Kategori: {navn}` gir to barn i React) slås
 * sammen til ett spenn. Mellomrom først og sist legges utenfor spennet: inne i det ville
 * nettleseren fjernet dem, og «Kategori: Fisk» ble «Kategori:Fisk».
 */
export const reserveWeight = (children: ReactNode): ReactNode => {
  const parts: ReactNode[] = [];
  Children.forEach(children, (child) => {
    const last = parts.length - 1;
    if (typeof child === 'string' || typeof child === 'number') {
      if (typeof parts[last] === 'string') parts[last] += String(child);
      else parts.push(String(child));
    } else {
      parts.push(child);
    }
  });

  return parts.map((part, index) => {
    if (typeof part !== 'string' || part.trim() === '') return <Fragment key={index}>{part}</Fragment>;
    const [, before, text, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(part) ?? ['', '', part, ''];
    return (
      <Fragment key={index}>
        {before}
        <span className={classes.reserved} data-label={text}>
          <span className={classes.text}>{text}</span>
        </span>
        {after}
      </Fragment>
    );
  });
};
