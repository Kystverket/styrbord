import classes from './alert.module.css';
import React from 'react';
import Icon from '../Icon/icon';
import { Surface, DataColor, Heading, Button } from '~/main';
import { Alert as DsAlert, AlertProps as DsAlertProps } from '@digdir/designsystemet-react';
import { smaller } from '../../../utils/sizing';
import { useTranslation } from '~/translations';

export type AlertProps = DsAlertProps & {
  title?: string;
  text?: string;
  children?: React.ReactNode;
  width?: 'content' | 'md' | 'full';
  'data-size'?: 'sm' | 'md' | 'lg';
  className?: string;
  /** Leses bare opp hvis elementet med rollen finnes på siden før meldingen settes inn. Se docs/varsler.md. */
  role?: 'alert' | 'status';
  /** Viser en lukkeknapp. Et viktig varsel bør ikke kunne lukkes. */
  onDismiss?: () => void;
  'border-style'?: 'none' | 'solid';
  'data-color'?: DataColor;
};

const Alert = ({
  title = undefined,
  'data-size': dataSize = 'md',
  text,
  width = 'content',
  className = '',
  'border-style': borderStyle = 'solid',
  onDismiss,
  ...props
}: AlertProps) => {
  const { t } = useTranslation();
  const classNames = [classes.alert, className, classes['width-' + width]];

  if (borderStyle === 'solid') {
    classNames.push(classes.bordered);
  }

  return (
    <DsAlert className={classNames.join(' ')} style={props.style} {...props} data-size={dataSize}>
      <Surface horizontal justify="between" align="start" gap={2}>
        <Surface horizontal align="start" gap={2}>
          <Surface gap={1}>
            {title && <Heading data-size={smaller(smaller(dataSize))}>{title}</Heading>}
            <div data-size={dataSize}>
              {text}
              {props.children}
            </div>
          </Surface>
        </Surface>
        {onDismiss ? (
          <Button
            variant="ghost"
            color="neutral"
            size={dataSize}
            icon
            className={classes.closeButton}
            onClick={onDismiss}
            aria-label={t('alert.close')}
          >
            <Icon material="close" size={dataSize} />
          </Button>
        ) : null}
      </Surface>
    </DsAlert>
  );
};

export default Alert;
