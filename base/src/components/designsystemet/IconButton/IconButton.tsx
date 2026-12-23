import { CSSProperties, FC } from 'react';
import { Button, ButtonProps } from '../Button/Button';

export type IconButtonProps = Omit<ButtonProps, 'text' | 'icon'> & {
  'aria-label': string;
};

export const IconButton: FC<IconButtonProps> = ({ style, ...props }) => {
  // Read by the icon-only rule in Button.module.scss.
  const iconSizeStyle = {
    '--kyv-icon-only-size': 'var(--ds-size-7)',
    ...style,
  } as CSSProperties;

  return <Button {...props} icon style={iconSizeStyle} />;
};
