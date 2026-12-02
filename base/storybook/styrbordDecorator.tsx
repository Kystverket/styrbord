import { PartialStoryFn, StoryContext } from 'storybook/internal/types';

import './storybook-style.scss';
import { STYRBORD_TRANSLATIONS_NAMESPACE, StyrbordTranslations } from '~/translations';
import { SprakProvider } from '@kystverket/sprak-react';

const StyrbordDecorator = (Story: PartialStoryFn, context: StoryContext) => {
  const locale = context.globals?.locale ?? 'nb-NO';
  // On a docs page the preview box sets the scheme (DocsPage has its own light/dark switch), so leave it to that.
  const colorScheme = context.viewMode === 'docs' ? undefined : (context.globals?.colorScheme ?? 'light');

  const sizeScale = context.globals?.sizeScale ?? 'current';

  document.documentElement.lang = locale;
  // Also on <html>, so portals and popovers rendered outside the wrapper get the same scale.
  document.documentElement.dataset.sizeScale = sizeScale;

  return (
    <div data-color-scheme={colorScheme} data-size-scale={sizeScale}>
      <SprakProvider locale={locale} defaultNamespace={STYRBORD_TRANSLATIONS_NAMESPACE}>
        <StyrbordTranslations>
          <Story />
        </StyrbordTranslations>
      </SprakProvider>
    </div>
  );
};

export default StyrbordDecorator;
