import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  stories: [
    '../storybook/**/*.mdx',
    '../storybook/**/*.stories.@(ts|tsx)',
    '../src/components/**/*.stories.@(ts|tsx)',
    '../src/data/**/*.stories.@(ts|tsx)',
  ],

  addons: [
    '@storybook/addon-onboarding',
    '@storybook/addon-links',
    '@chromatic-com/storybook',
    'storybook-addon-tag-badges',
    {
      name: '@storybook/addon-docs',
      // MDX støtter ikke GitHub-markdown (tabeller, gjennomstreking, oppgavelister) uten remark-gfm.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
  ],

  core: {
    disableWhatsNewNotifications: true,
  },

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  staticDirs: ['../assets'],

  docs: {},

  // The code shown for a story is written out from the components' runtime names. A production build minifies
  // them (`Accent` became `GMt`, `Surface` lost its name and showed as `Component`), so keep them.
  viteFinal: (viteConfig) => ({ ...viteConfig, esbuild: { ...viteConfig.esbuild, keepNames: true } }),
};
export default config;
