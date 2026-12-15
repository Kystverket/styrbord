import { Surface, Icon, IconId, Logo, LogoVariant, Label, Paragraph, AvatarProps } from '~/main';
import classes from './Header.module.css';
import { Fragment, ReactNode, useContext } from 'react';
import { useTranslation } from '~/translations';
import { ApplicationHeaderContext, HeaderContext } from './headerContext';
import { HeaderApps } from './HeaderApps';
import { HeaderProfile } from './HeaderProfile';
import { HeaderMobile } from './HeaderMobile';
import { BoxWidthProp } from '../Box/box';

export type HeaderPosition = 'main' | 'profile';

export type HeaderLinkItem = {
  applicationId?: string;
  position?: HeaderPosition;
  icon?: IconId;
  label: string;
  url: string;
  children?: ReactNode;
};

export type HeaderLinkItemWithOnClick = HeaderLinkItem & {
  onClick?: (e?: React.UIEvent | undefined) => void;
};

export type HeaderApplication = {
  id: string;
  name: string;
  icon?: IconId;
};

export interface HeaderProps {
  logo: {
    title?: string;
    url: string;
    variant?: LogoVariant;
    product?: string;
  };
  /** Applikasjonene brukeren kan bytte mellom. Applikasjonsvelgeren vises bare når det er mer enn én. */
  applications?: HeaderApplication[];
  links?: HeaderLinkItem[];
  profile?: HeaderProfile;
  loginHandler?: () => void;
  logoutHandler?: () => void;
  width?: BoxWidthProp;
  slots?: {
    preLinks?: ReactNode;
    postLinks?: ReactNode;
    widgets?: ReactNode;
  };
}

type HeaderProfile = {
  /**
   * A stable id for the user. Seeds the avatar's generated color or pattern, and is what an
   * `AvatarProvider`'s `auto-reserved-seed` should be set to. Falls back to `name`.
   */
  id?: string;
  name: string;
  department?: string;
  /**
   * URL of a profile picture. Falls back to initials when unset or when the image fails to load.
   */
  image?: string;
  /**
   * Props for the profile avatar. Every `Avatar` prop is accepted except those the header sets
   * itself, so new `Avatar` props reach the header without changes here.
   * Without it, the avatar is `data-color="extra1"` unless an `AvatarProvider` sets `auto`.
   */
  avatarStyle?: Omit<AvatarProps, 'aria-label' | 'aria-hidden' | 'initials' | 'children' | 'data-size'>;
};

export const nameToInitials = (name?: string): string => {
  if (!name) return '';

  const parts = name.split(' ');
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return parts[0].charAt(0).toUpperCase() + parts[parts.length - 1].charAt(0).toUpperCase();
};

export function MainLinkItem(props: HeaderLinkItemWithOnClick) {
  const { LinkComponent } = useContext(HeaderContext);

  if (props.url) {
    return (
      <LinkComponent href={props.url} className={classes.mainLinkButton} onClick={props.onClick}>
        {props.icon && <Icon material={props.icon} />}
        <Paragraph>{props.label}</Paragraph>
      </LinkComponent>
    );
  }

  return <Fragment>{props.children}</Fragment>;
}

export function Header({
  logo: { title = undefined, variant = 'horizontal', product, url },
  links,
  slots,
  width = 'container',
  profile,
  applications,
  loginHandler,
  logoutHandler,
}: Readonly<HeaderProps>) {
  const { t } = useTranslation();
  const { LinkComponent } = useContext(HeaderContext);
  const { applicationId: currentApplicationId } = useContext(ApplicationHeaderContext);

  const mainLinks =
    links?.filter(
      (link) =>
        !('position' in link) ||
        (link.position === 'main' && (!link.applicationId || link.applicationId === currentApplicationId)),
    ) || [];

  return (
    <Surface horizontal justify="center" align="center" className={classes.headerContainer}>
      <Surface
        className={classes.headerInlinePadding}
        horizontal
        gap={3}
        align="center"
        justify="between"
        width={width}
      >
        <Surface horizontal align="center" gap={4}>
          <a className={classes.logoLink} href={url}>
            <Logo
              className={classes.logo}
              variant={variant}
              product={product}
              height={47}
              alt={title ?? t('header.alt-text')}
            />
            {title && <Label className={classes.titleText}>{title}</Label>}
          </a>
        </Surface>

        <Surface horizontal gap={3} align="center" className="">
          <Surface horizontal gap={3} align="center" className={classes.smallScreenHide}>
            {slots?.preLinks}
            {mainLinks.map((link, index) => (
              <MainLinkItem key={index} {...link} />
            ))}
            {slots?.postLinks}
          </Surface>
          <Surface horizontal gap={0} align="center">
            <div className={classes.notSmallScreenHide + ' mobile-menu'}>
              <HeaderMobile
                applications={applications}
                links={links}
                loginHandler={loginHandler}
                logoutHandler={logoutHandler}
                profile={profile}
                slots={slots}
              />
            </div>
            <Surface horizontal gap={0} align="center" className={classes.smallScreenHide}>
              <HeaderApps links={links} applications={applications} />
              {slots?.widgets}
              <HeaderProfile links={links} profile={profile} logoutHandler={logoutHandler} />
              {loginHandler && !profile && (
                <LinkComponent
                  onClick={() => {
                    loginHandler?.();
                  }}
                  className={classes.mainLinkButton}
                >
                  <Icon material="login" />
                  <Paragraph>{t('header.login')}</Paragraph>
                </LinkComponent>
              )}
            </Surface>
          </Surface>
        </Surface>
      </Surface>
    </Surface>
  );
}
