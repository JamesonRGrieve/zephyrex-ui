import path from 'node:path';
import type { StorybookConfig } from '@storybook/nextjs';
import { vendorAliases } from '../scripts/vendor-aliases.mjs';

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
      // Vendored cross-imports resolve through the one shared map as exact-match
      // ($) aliases, ahead of the general `@` prefix (see scripts/vendor-aliases.mjs).
      ...Object.fromEntries(vendorAliases(path.resolve('.')).map(([specifier, file]) => [`${specifier}$`, file])),
      '@': path.resolve('src'),
    };
    return webpackConfig;
  },
};

export default config;
