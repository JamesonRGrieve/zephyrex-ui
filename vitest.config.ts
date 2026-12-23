import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { vendorAliases } from './scripts/vendor-aliases.mjs';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Vendored cross-imports resolve through the one shared map, as exact
    // matches ahead of the general `@` prefix (see scripts/vendor-aliases.mjs).
    alias: [
      ...vendorAliases(__dirname).map(([specifier, file]) => ({
        find: new RegExp(`^${specifier.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`),
        replacement: file,
      })),
      { find: '@', replacement: resolve(__dirname, 'src') },
    ],
    // The linked @jgrieve/forms resolves its own React; force a single instance
    // so its hook-using components (DynamicForm) share this package's React.
    dedupe: ['react', 'react-dom', 'react/jsx-runtime'],
  },
  test: {
    include: ['tests/**/*.test.{ts,tsx}', 'src/**/*.test.{ts,tsx}'],
    exclude: ['node_modules/**', 'dist/**', 'storybook-static/**'],
    environment: 'happy-dom',
    // Tests never load iframe pages: a rendered embed (e.g. YouTube) otherwise fetches the real
    // page over the network, which made a gate time out on a slow runner (2026-12-23).
    environmentOptions: { happyDOM: { settings: { disableIframePageLoading: true } } },
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    // react-tweet imports CSS modules from its dist; inline it so Vite
    // transforms those imports instead of Node failing on `.css`.
    server: { deps: { inline: ['react-tweet'] } },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'node_modules/**',
        'dist/**',
        '**/*.test.{ts,tsx}',
        '**/*.stories.{ts,tsx}',
        'src/index.ts',
        'src/app/**',
        'src/vendor/**',
      ],
    },
  },
});
