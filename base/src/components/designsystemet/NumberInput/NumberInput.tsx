import { Textfield } from '@digdir/designsystemet-react';
import classes from './NumberInput.module.scss';
import { LabelContent } from '~/main';
import { hideLabelClass, InputSize, inputWidthClass, textfieldLabelProps } from '~/utils/input/input';
import { useEffect, useState } from 'react';

export interface NumberInputProps {
  optional?: boolean | string | undefined;
  required?: boolean | string | undefined;
  className?: string;
  placeholder?: string;
  label?: string;
  /** Skjuler labelen visuelt. Den leses fortsatt opp av skjermlesere og er koblet til feltet. */
  hideLabel?: boolean;
  description?: string;
  value: number | null | undefined;
  onBlur?: () => void;
  onChange?: (value?: number) => void;
  error?: string | boolean | null;
  disabled?: boolean;
  readOnly?: boolean;
  inputMode?: 'numeric' | 'decimal';
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  align?: 'left' | 'right';
  width?: InputSize;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** Slås sammen med id-ene feltet selv setter for beskrivelse og feilmelding. */
  'aria-describedby'?: string;
}

export const NumberInput = ({
  width = 'full',
  inputMode = 'numeric',
  className,
  align = 'left',
  ...props
}: NumberInputProps) => {
  const [internalValue, setInternalValue] = useState<string | undefined | null>(props.value?.toString());

  useEffect(() => {
    if (props.value?.toString() !== internalValue) {
      setInternalValue(props.value?.toString());
    }
  }, [props.value]);

  return (
    <Textfield
      id={props.id}
      className={[className, inputWidthClass(width), classes['align-' + align], hideLabelClass(props.hideLabel)]
        .filter(Boolean)
        .join(' ')}
      {...textfieldLabelProps(
        props.label ? (
          <LabelContent text={props.label} required={props.required} optional={props.optional} />
        ) : undefined,
        props['aria-label'],
        props['aria-labelledby'],
      )}
      aria-describedby={props['aria-describedby']}
      description={props.description}
      readOnly={props.readOnly}
      placeholder={props.placeholder}
      disabled={props.disabled}
      value={internalValue ?? ''}
      onBlur={props.onBlur}
      onChange={(event) => {
        let v = event.target.value.replace(',', '.').replace(/[^0-9.,-]/g, '');
        while (v.split('.').length > 2) {
          v = v.replace('.', '');
        }
        if ([',', '.'].includes(v[v.length - 1]) || v === '-' || isNaN(Number(v))) {
          setInternalValue(v);
        } else if (v.length > 0) {
          setInternalValue(v);
          props.onChange?.(parseFloat(v));
        } else {
          setInternalValue('');
          props.onChange?.(undefined);
        }
      }}
      inputMode={inputMode}
      error={props.error}
      prefix={props.prefix}
      suffix={props.suffix}
      type="text"
      min={props.min}
      max={props.max}
    />
  );
};
