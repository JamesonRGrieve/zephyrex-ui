import path from 'node:path';
import type { StorybookConfig } from '@storybook/nextjs';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/nextjs',
    options: {},
  },
  staticDirs: [],
  webpackFinal: (webpackConfig) => {
    webpackConfig.resolve ??= {};
    webpackConfig.resolve.alias = {
      ...webpackConfig.resolve.alias,
      // Exact-match aliases ($) for library-internal hooks a vendored component
      // imports via `@/hooks/*`; must precede the general `@` prefix alias.
      '@/hooks/useClickOutside$': path.resolve('src/vendor/motion-primitives/hooks/useClickOutside.tsx'),
      '@/hooks/usePreventScroll$': path.resolve('src/vendor/motion-primitives/hooks/usePreventScroll.tsx'),
      '@': path.resolve('src'),
    };
    return webpackConfig;
  },
};

export default config;
