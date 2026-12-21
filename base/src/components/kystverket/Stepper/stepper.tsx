import classes from './stepper.module.css';
import { Icon, IconId } from '~/main';
import { styrbordPaletteColors, styrbordSemanticColors } from '@kystverket/styrbord-tokens/colors';
import { useTranslation } from '~/translations';

export const stepItemColorOptions = ['auto', ...styrbordSemanticColors, ...styrbordPaletteColors];
export type StepItemColor = (typeof stepItemColorOptions)[number];

export interface StepItem {
  identifier?: string;
  label: string;
  icon?: IconId | 'index' | 'auto';
  'data-color'?: StepItemColor;
  variant?: 'auto' | 'filled' | 'subtle' | 'outline';
  onClick?: (item: StepItem) => void;
}

interface StepItemProps extends StepItem {
  placement: 'before' | 'current' | 'after';
  index: number;
  labels: 'always' | 'never';
  itemOrientation?: 'horizontal' | 'vertical';
}

export interface StepperProps {
  steps: StepItem[];
  step: number;
  'data-size'?: 'sm' | 'md' | 'lg';
  labels?: 'always' | 'current' | 'never';
  orientation?: 'horizontal' | 'vertical';
  itemOrientation?: 'horizontal' | 'vertical';

  forceOrientation?: boolean;
}

const StepItem = ({
  identifier,
  placement,
  icon = 'auto',
  'data-color': dataColor = 'auto',
  variant = 'auto',
  label,
  labels,
  onClick,
  index,
  itemOrientation = 'horizontal',
}: StepItemProps) => {
  const { scopedT } = useTranslation();
  const t = scopedT('stepper');
  const autoColor = placement === 'current' || onClick ? 'primary' : 'neutral';
  if (dataColor === 'auto') dataColor = autoColor;

  const autoStyle = placement === 'before' ? 'outline' : placement === 'current' ? 'filled' : 'outline';
  if (variant === 'auto') variant = autoStyle;

  let iconContent = <span>{index}</span>;
  if (icon === 'auto') {
    iconContent =
      placement === 'before' ? <Icon material="check" className={classes.stepperIcon} /> : <span>{index}</span>;
  } else if (icon === 'index') {
    iconContent = <span>{index}</span>;
  } else {
    iconContent = <Icon material={icon} className={classes.stepperIcon} />;
  }

  const content = (
    <>
      <span className={classes.icon}>{iconContent}</span>
      {labels === 'always' ? (
        <span className={classes.label}>{label}</span>
      ) : (
        // The label is not shown, but screen readers still need it: `title` alone is not a reliable name.
        <span className="ds-sr-only">{label}</span>
      )}
      {/* The check icon is aria-hidden, so a completed step says so in text. */}
      {placement === 'before' && <span className="ds-sr-only">, {t('completed')}</span>}
    </>
  );

  const classNames = [
    classes.step,
    classes[`item-orientation-${itemOrientation}`],
    classes[`is-${placement}`],
    classes[`has-variant-${variant}`],
    onClick ? classes.clickable : '',
  ].join(' ');

  if (onClick) {
    return (
      <button
        type="button"
        title={label}
        aria-current={placement === 'current' ? 'step' : undefined}
        data-color={dataColor}
        className={classNames}
        onClick={() =>
          onClick({
            identifier,
            label,
          })
        }
      >
        {content}
      </button>
    );
  }

  return (
    <span
      data-color={dataColor}
      className={classNames}
      title={label}
      aria-current={placement === 'current' ? 'step' : undefined}
    >
      {content}
    </span>
  );
};

const calcPlacement = (currentStep: number, currentStepItemIndex: number) => {
  if (currentStepItemIndex < currentStep) return 'before';
  if (currentStepItemIndex > currentStep) return 'after';
  return 'current';
};

const Stepper = ({
  steps,
  step,
  labels = 'always',
  orientation = 'horizontal',
  forceOrientation = false,
  itemOrientation = 'horizontal',
  'data-size': dataSize,
}: StepperProps) => {
  return (
    <div className={[classes['step-outer-container']].join(' ')} data-size={dataSize}>
      {/* role="list" because Safari drops list semantics from a list with `list-style: none`. */}
      <ol
        role="list"
        className={[
          classes['step-container'],
          classes[`orientation-${orientation}`],
          classes[`orientation-${forceOrientation ? 'forced' : 'auto'}`],
          classes[`item-orientation-${itemOrientation}`],
        ].join(' ')}
      >
        {steps
          .map<Omit<StepItemProps, 'labels'>>((item, index) => {
            return {
              ...item,
              index: index + 1,
              placement: calcPlacement(step, index),
              itemOrientation,
            };
          })
          .map<StepItemProps>((item) => {
            return {
              ...item,
              labels: labels === 'current' ? (item.placement === 'current' ? 'always' : 'never') : labels,
            };
          })
          .map((item, index) => (
            // The <li> has `display: contents`, so the divider and the step are laid out as before.
            <li key={item.label} className={classes['step-list-item']}>
              {index > 0 && <span className={[classes.divider].join(' ')} aria-hidden="true" />}
              <StepItem {...item} />
            </li>
          ))}
      </ol>
    </div>
  );
};

export default Stepper;
