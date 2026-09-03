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
      '@/components/ui/button$': path.resolve('src/vendor/shadcn/button.tsx'),
      '@/components/ui/scroll-area$': path.resolve('src/vendor/shadcn/scroll-area.tsx'),
      '@/registry/magicui/tweet-card$': path.resolve('src/vendor/magicui/tweet-card.tsx'),
      '@': path.resolve('src'),
    };
    return webpackConfig;
  },
};

export default config;
