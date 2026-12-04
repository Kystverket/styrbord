import { DataColor, DataColorVariant } from '~/main';
import type { IconId } from '../Icon/icon.types';

type ClickableCardBaseProps = {
  heading: string;
  description?: string;
  children?: React.ReactNode;
  'data-size'?: 'sm' | 'md' | 'lg';
  'data-color-variant'?: DataColorVariant;
  'data-color'?: DataColor;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  icon?: IconId;
  chevron?: boolean;
  'border-style'?: 'none' | 'solid';
  className?: string;
  /**
   * Replaces `heading` as the accessible name of the card's link or button. Usually not needed: the
   * heading already is the name. If you set it, start it with the heading text (e.g. "Søknad 42, åpne
   * detaljer" for the heading "Søknad 42"), or screen-reader and voice-control users get a name that
   * does not match what they see (WCAG 2.5.3 Label in Name).
   */
  'aria-label'?: string;
};

type ClickableCardLinkProps = ClickableCardBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type ClickableCardButtonProps = ClickableCardBaseProps & {
  href?: never;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export type ClickableCardProps = ClickableCardLinkProps | ClickableCardButtonProps;
