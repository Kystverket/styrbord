import { useId } from 'react';
import { Surface, Heading, Icon } from '~/main';
import classes from './ClickableCard.module.css';
import type { ClickableCardProps } from './ClickableCard.types';

/*
 * The card is a plain container, not a <button> or <a>: those may only hold phrasing content, and a
 * screen reader would read the whole card (heading, description and slot) as the control's name.
 * Instead the link or button sits inside the heading, so its name is the heading alone, and its
 * ::after is stretched over the card to make the whole surface clickable (WCAG 4.1.2). The
 * description is attached with aria-describedby.
 */
const ClickableCard = (props: ClickableCardProps) => {
  const {
    heading,
    description,
    children,
    'data-size': dataSize = 'md',
    'data-color-variant': variant = 'base',
    'data-color': dataColor = 'neutral',
    headingLevel = 2,
    icon,
    chevron = true,
    'border-style': borderStyle = 'solid',
    className = '',
    'aria-label': ariaLabel,
  } = props;
  const descriptionId = useId();
  const cardClasses = [classes.card, borderStyle === 'solid' ? classes.bordered : '', className]
    .filter(Boolean)
    .join(' ');
  const hasSlot = children !== undefined && children !== null;

  const action =
    typeof props.href === 'string' ? (
      <a
        href={props.href}
        target={props.target}
        rel={props.target === '_blank' ? (props.rel ?? 'noopener noreferrer') : props.rel}
        className={classes.action}
        aria-label={ariaLabel}
        aria-describedby={description ? descriptionId : undefined}
        onClick={props.onClick}
      >
        {heading}
      </a>
    ) : (
      <button
        type="button"
        className={classes.action}
        aria-label={ariaLabel}
        aria-describedby={description ? descriptionId : undefined}
        onClick={props.onClick}
      >
        {heading}
      </button>
    );

  return (
    <div className={cardClasses} data-size={dataSize} data-color={dataColor} data-color-variant={variant}>
      <Surface horizontal align="center" className={classes.header}>
        {icon && <Icon material={icon} className={classes.icon} size="lg" />}
        <Heading data-size="xs" level={headingLevel} className={classes.heading}>
          {action}
        </Heading>
        {chevron && <Icon material="chevron_right" className={classes.icon} size="lg" />}
      </Surface>
      {description && (
        // A plain <p>: <Paragraph data-size> would reset the card's own data-size for the text inside.
        <p id={descriptionId} className={classes.description}>
          {description}
        </p>
      )}
      {hasSlot && <div className={classes.slot}>{children}</div>}
    </div>
  );
};

export default ClickableCard;
