import { FC } from 'react';
import { Link as DsLink, LinkProps as DsLinkProps, MergeRight } from '@digdir/designsystemet-react';
import classes from './Link.module.css';
import { Icon, IconId } from '~/main';

/**
 * `color` er utelatt: det er et foreldet HTML-attributt som React sender rett til `<a>`, der det
 * er ugyldig markup og ikke gjør noe. Bruk `data-color` for å velge farge.
 */
export type LinkProps = MergeRight<
  Omit<DsLinkProps, 'color'>,
  {
    underline?: boolean;
    icon?: IconId;
  }
>;

export const Link: FC<LinkProps> = ({ underline, icon, className, children, ...props }) => {
  // Fjernes også ved kjøring, for kall som går forbi typen (spread, JS).
  const rest: typeof props & { color?: string } = { ...props };
  delete rest.color;

  const classList = [className];

  if (underline === undefined || underline === true) {
    classList.push(classes['with-underline']);
  } else {
    classList.push(classes['without-underline']);
  }

  if (icon) {
    classList.push(classes['with-icon']);
    children = (
      <>
        <Icon material={icon} size="sm" className={classes['link-icon']} />
        <span className={classes['link-icon-text']}>{children}</span>
      </>
    );
  } else {
    classList.push(classes['without-icon']);
  }

  return (
    <DsLink className={classList.join(' ')} {...rest}>
      {children}
    </DsLink>
  );
};
