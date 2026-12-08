import { colors } from '@kystverket/styrbord-tokens/colors';
import { create } from 'storybook/theming';

export default create({
  base: 'light',
  brandTitle: 'Styrbord',
  brandUrl: '.',
  brandImage: 'https://www.kystverket.no/UI/Icons/logo.svg',
  brandTarget: '_self',
  colorPrimary: colors.light.primary.brand,

  appBg: colors.light.primary.backgroundDefault,
  fontBase: 'var(--ds-font-family), sans-serif',

  appBorderRadius: 2,
  inputBorderRadius: 2,
});
