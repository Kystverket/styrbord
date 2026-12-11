import { useId, useRef } from 'react';
import { Textfield as DsTextField, ValidationMessage } from '@digdir/designsystemet-react';
import { Surface, LabelContent } from '~/main';
import { CharacterCounter } from '~/components/shared/CharacterCounter/CharacterCounter';
import { hideLabelClass, InputSize, inputWidthClass, textfieldLabelProps } from '~/utils/input/input';
import classes from './TextArea.module.scss';

export const Textfield = null;

export interface TextAreaProps {
  optional?: boolean | string | undefined;
  required?: boolean | string | undefined;
  className?: string;
  placeholder?: string;
  label?: string;
  /** Skjuler labelen visuelt. Den leses fortsatt opp av skjermlesere og er koblet til feltet. */
  hideLabel?: boolean;
  description?: string | React.ReactNode;
  value: string | null | undefined;
  onBlur?: () => void;
  onChange?: (value: string) => void;
  error?: string | boolean | null;
  disabled?: boolean;
  readOnly?: boolean;
  inputMode?: 'email' | 'tel' | 'search' | 'text' | 'none' | 'url' | 'numeric' | 'decimal';
  maxLength?: number;
  minHeight?: 'sm' | 'md' | 'lg';
  width?: InputSize;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** Slås sammen med id-ene feltet selv setter for beskrivelse, feilmelding og tegnteller. */
  'aria-describedby'?: string;
}

export const TextArea = ({
  width = 'full',
  className,
  label,
  hideLabel,
  required,
  optional,
  onChange,
  value,
  maxLength,
  minHeight = 'md',
  error,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  ...props
}: TextAreaProps) => {
  const counterId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);

  return (
    <Surface gap={2} ref={wrapperRef}>
      <DsTextField
        className={`${classes.textArea} ${classes[minHeight]} ${className} ${inputWidthClass(width)} ${hideLabelClass(hideLabel) ?? ''}`}
        {...textfieldLabelProps(
          label ? <LabelContent text={label} required={required} optional={optional} /> : undefined,
          ariaLabel,
          ariaLabelledBy,
        )}
        value={value ?? ''}
        onChange={(event) => {
          onChange?.(event.target.value);
        }}
        maxLength={maxLength}
        multiline
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={
          [ariaDescribedBy, maxLength === undefined ? undefined : counterId].filter(Boolean).join(' ') || undefined
        }
        {...props}
      />
      {maxLength !== undefined && (
        <CharacterCounter
          id={counterId}
          count={(value ?? '').length}
          maxLength={maxLength}
          focusScopeRef={wrapperRef}
        />
      )}
      {typeof error === 'string' && <ValidationMessage>{error}</ValidationMessage>}
    </Surface>
  );
};
