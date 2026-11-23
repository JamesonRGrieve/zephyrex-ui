import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Exact aliases (listed first, first match wins) for library-internal
      // hooks a vendored component imports via `@/hooks/*`.
      '@/hooks/useClickOutside': resolve(__dirname, 'src/vendor/motion-primitives/hooks/useClickOutside.tsx'),
      '@/hooks/usePreventScroll': resolve(__dirname, 'src/vendor/motion-primitives/hooks/usePreventScroll.tsx'),
      // Vendored components that reference shadcn primitives or a sibling
      // component resolve to our canonical vendored copies (config-only).
      '@/components/ui/button': resolve(__dirname, 'src/vendor/shadcn/button.tsx'),
      '@/components/ui/scroll-area': resolve(__dirname, 'src/vendor/shadcn/scroll-area.tsx'),
      '@/registry/magicui/tweet-card': resolve(__dirname, 'src/vendor/magicui/tweet-card.tsx'),
      '@': resolve(__dirname, 'src'),
      '@/zephyrex-ui': resolve(__dirname, 'src'),
    },
    // The linked @jgrieve/forms resolves its own React; force a single instance
    // so its hook-using components (DynamicForm) share this package's React.
    dedupe: ['react', 'react-dom', 'react/jsx-runtime'],
  },
  test: {
    include: ['tests/**/*.test.{ts,tsx}', 'src/**/*.test.{ts,tsx}'],
    exclude: ['node_modules/**', 'dist/**', 'storybook-static/**'],
    environment: 'happy-dom',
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
