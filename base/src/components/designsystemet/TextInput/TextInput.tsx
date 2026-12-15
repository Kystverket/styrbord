import { Textfield as DsTextField } from '@digdir/designsystemet-react';
import { HTMLInputAutoCompleteAttribute } from 'react';
import { LabelContent } from '~/main';
import { hideLabelClass, InputSize, inputWidthClass, textfieldLabelProps } from '~/utils/input/input';

export interface TextInputProps {
  optional?: boolean | string | undefined;
  required?: boolean | string | undefined;
  className?: string;
  placeholder?: string;
  label?: string;
  /** Skjuler labelen visuelt. Den leses fortsatt opp av skjermlesere og er koblet til feltet. */
  hideLabel?: boolean;
  description?: string;
  value: string | null | undefined;
  onBlur?: () => void;
  onChange?: (value: string) => void;
  error?: string | null;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  inputMode?: 'email' | 'tel' | 'search' | 'text' | 'none' | 'url' | 'numeric' | 'decimal';
  prefix?: string;
  suffix?: string;
  id?: string;
  type?: 'email' | 'hidden' | 'password' | 'tel' | 'text' | 'time' | 'url';
  width?: InputSize;
  autoComplete?: HTMLInputAutoCompleteAttribute;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** Slås sammen med id-ene feltet selv setter for beskrivelse og feilmelding. */
  'aria-describedby'?: string;
}

export const TextInput = ({
  width = 'full',
  type = 'text',
  className,
  label,
  hideLabel,
  loading,
  required,
  optional,
  onChange,
  value,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: TextInputProps) => {
  return (
    <DsTextField
      className={[className, inputWidthClass(width), hideLabelClass(hideLabel)].filter(Boolean).join(' ')}
      {...textfieldLabelProps(
        label ? <LabelContent text={label} loading={loading} required={required} optional={optional} /> : undefined,
        ariaLabel,
        ariaLabelledBy,
      )}
      value={value ?? ''}
      onChange={(event) => {
        onChange?.(event.target.value);
      }}
      type={type}
      {...props}
    />
  );
};
