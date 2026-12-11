import { useId } from 'react';
import { Fieldset, LabelContent, ValidationMessage } from '~/main';
import Icon from '../Icon/icon';
import classes from './RadioCardGroup.module.css';
import type { RadioCardGroupProps, RadioCardOption } from './RadioCardGroup.types';

const renderIcon = (icon: RadioCardOption['icon']) => {
  if (typeof icon === 'string') return <Icon material={icon} className={classes.materialIcon} />;
  return icon;
};

/**
 * Single choice shown as large cards with an icon and text. A real radio group: a `fieldset` with the
 * label as `legend`, and a native, visually hidden `input type="radio"` inside each card's `label`, so
 * screen readers announce the selected value and the arrow keys move the selection.
 */
const RadioCardGroup = (props: RadioCardGroupProps) => {
  const generatedId = useId();
  const groupName = props.name ?? props.id ?? generatedId;
  const errorId = useId();
  const errorText = typeof props.error === 'string' && props.error.length > 0 ? props.error : undefined;
  const hasError = !!props.error;

  return (
    <Fieldset disabled={props.disabled}>
      <Fieldset.Legend>
        <LabelContent text={props.label} required={props.required} optional={props.optional} />
      </Fieldset.Legend>
      {props.description && <Fieldset.Description>{props.description}</Fieldset.Description>}
      <div id={props.id} className={classes.group} data-color={hasError ? 'danger' : undefined}>
        {props.options.map((option) => {
          const icon = renderIcon(option.icon);
          return (
            <label key={String(option.value)} className={classes.card}>
              <input
                type="radio"
                className={classes.input}
                name={groupName}
                value={String(option.value)}
                checked={option.value === props.value}
                disabled={props.disabled || option.disabled}
                readOnly={props.readonly}
                aria-readonly={props.readonly ? true : undefined}
                aria-invalid={hasError ? true : undefined}
                aria-describedby={errorText ? errorId : undefined}
                onClick={(event) => {
                  // A radio button has no native read-only state; this is how Designsystemet's Input does it.
                  if (props.readonly) event.preventDefault();
                }}
                onChange={() => {
                  if (!props.readonly) props.onChange?.(option.value);
                }}
                onBlur={() => props.onBlur?.()}
              />
              {icon && (
                <span className={classes.icon} aria-hidden>
                  {icon}
                </span>
              )}
              <span className={classes.label}>{option.label}</span>
              {option.description && <span className={classes.description}>{option.description}</span>}
            </label>
          );
        })}
      </div>
      {/*
        Samme kobling som i BorderedRadioGroup: ds-field (designsystemet-web) kobler bare en feilmelding som
        er direkte barn av fieldset-et og fantes da feltene ble rendret, så vi kobler den selv. div-en holder
        ds-field unna, så id-en ikke havner to ganger i aria-describedby.
      */}
      {errorText && (
        <div>
          <ValidationMessage id={errorId}>{errorText}</ValidationMessage>
        </div>
      )}
    </Fieldset>
  );
};

export default RadioCardGroup;
