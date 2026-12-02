import { FC, ReactNode, useContext } from 'react';
import { Avatar as DsAvatar, AvatarProps as DsAvatarProps, MergeRight, Tooltip } from '@digdir/designsystemet-react';
import BoringAvatar from 'boring-avatars';
import classes from './Avatar.module.scss';
import {
  autoSolidColor,
  noSeedStyles,
  borderStyleClasses,
  boringColors,
  sizeClasses,
  determineAutoMode,
  matchReservedSeed,
} from './Avatar.helpers';
import { AvatarContext } from './Avatar.context';
import { DataColor, DataColorVariant } from '~/main';

export type AvatarBoringVariant =
  | 'marble'
  | 'beam'
  | 'pixel'
  | 'sunset'
  | 'ring'
  | 'bauhaus'
  | 'geometric'
  | 'abstract';

export type AvatarAuto = boolean | 'solid' | AvatarBoringVariant;

type AriaLabel = {
  /**
   * The name of the person the avatar represents.
   */
  'aria-label': string;
};
type AriaHidden = Partial<AriaLabel> & {
  'aria-hidden': true | 'true';
};

export type AvatarProps = MergeRight<
  DsAvatarProps,
  (AriaLabel | AriaHidden) & {
    /**
     * What `auto` seeds the generated color or pattern from, typically a user id. Use it when two
     * people can share a name, or when `aria-label` holds more than the name. Falls back to
     * `aria-label` when unset or blank.
     */
    'auto-seed'?: string;
    /**
     * Prefer `accent`, `extra1`, `extra2`, `lyng` or `sol`: their base colors are balanced with
     * each other, and they are the ones `auto="solid"` picks from. `primary` and `neutral` work too.
     */
    'data-color'?: DataColor;
    'data-color-variant'?: DataColorVariant;
    'data-size'?: '2xs' | '3xs' | DsAvatarProps['data-size'];
    'border-style'?: 'solid' | 'dashed' | 'dotted' | 'double' | 'none';
    /**
     * Tooltip text to display on hover.
     */
    tooltip?: string;
    /**
     * When true, overlays a checkmark on the avatar with a subtle dimming effect.
     */
    checked?: boolean;
    /**
     * Renders a generated [boring avatar](https://boringavatars.com) in Kystverket's colors,
     * seeded from `auto-seed`, or `aria-label` when that is unset. Ignored when `children` is set.
     *
     * Defaults to the `auto` of the nearest `AvatarProvider`. Set to `false` to opt this avatar
     * out of a provider's default and render it without generated colors.
     */
    auto?: AvatarAuto;
  }
>;

export const Avatar: FC<AvatarProps> = ({
  'data-size': size = 'md',
  'border-style': borderStyle,
  className,
  tooltip,
  checked,
  auto,
  children,
  'auto-seed': autoSeed,
  ...rest
}) => {
  const classList = [className, sizeClasses(size), borderStyleClasses(borderStyle)];
  // An empty or blank seed (e.g. a missing id) falls back to the label rather than seeding every such avatar alike
  const seedAutoFrom = autoSeed?.trim() ? autoSeed : rest['aria-label'];

  const context = useContext(AvatarContext);
  const autoMode = determineAutoMode(auto ?? context.auto, seedAutoFrom);
  const isReserved = matchReservedSeed(seedAutoFrom, context.reservedSeed);
  const isBoring = autoMode !== undefined && autoMode !== 'solid';

  if (isBoring) {
    classList.push(classes.boring);
  }

  const wrapperClass = [classes.wrapper, checked ? classes.checked : undefined].filter(Boolean).join(' ');
  // A data-color on the avatar itself wins over the solid color
  const isSolid = autoMode === 'solid' && !rest['data-color'];
  const solidColor = isSolid ? autoSolidColor(seedAutoFrom, isReserved, context.reservedIndex) : undefined;
  const solidStyles = isSolid && !solidColor ? noSeedStyles : {};

  const props = {
    'data-size': size,
    className: classList.join(' '),
    ...rest,
    'data-color': rest['data-color'] ?? solidColor,
    style: { ...solidStyles, ...rest.style },
  } as DsAvatarProps;
  let content = null;

  const boringAvatar = isBoring ? (
    <BoringAvatar variant={autoMode} name={seedAutoFrom ?? ''} colors={boringColors} size="100%" square />
  ) : null;

  // Text gets its own box so the CSS can trim it to cap height and centre that: Designsystemet renders it as bare
  // text in a flex container, which centres the font's em box and leaves the letters off-centre.
  const asText = (node: ReactNode) =>
    typeof node === 'string' || typeof node === 'number' ? <span className={classes.text}>{node}</span> : node;

  if (isBoring && children) {
    content = (
      <>
        <div className={classes.boringChildren}>{asText(children)}</div>
        {boringAvatar}
      </>
    );
  } else if (isBoring && !children) {
    content = boringAvatar;
  } else {
    // Designsystemet falls back to `initials` when there are no children; wrap those too.
    content = asText(children ?? rest.initials);
  }

  // Only wrap when the check overlay is used, so .ds-avatar stays a direct child of e.g. AvatarStack's <li>
  const avatar =
    checked === undefined ? (
      <DsAvatar {...props}>{content}</DsAvatar>
    ) : (
      <span className={wrapperClass}>
        <DsAvatar {...props}>{content}</DsAvatar>
        <span
          className={classes.checkOverlay}
          data-variant={(rest as unknown as { 'data-variant'?: string })['data-variant']}
          aria-hidden="true"
        />
      </span>
    );

  if (tooltip) {
    return <Tooltip content={tooltip}>{avatar}</Tooltip>;
  }

  return avatar;
};
