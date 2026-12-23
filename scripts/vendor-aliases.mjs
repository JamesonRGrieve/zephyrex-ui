// SPDX-License-Identifier: AGPL-3.0-or-later
// The one map from the import specifiers vendored components use (`@/components/ui/*`,
// `@/hooks/*`, a registry's own `@/registry/...` paths) to the vendored copies that
// satisfy them. Vendored files stay byte-for-byte upstream; these aliases are how
// their cross-imports resolve.
//
// Each prefix lists candidate folders in priority order: the first folder holding a
// file of that name wins (shadcn's canonical primitives before a registry's own
// copies). Vitest and Storybook read the exact aliases from `vendorAliases()`;
// tsconfig.json mirrors the same prefixes as wildcard `paths` with the same order.
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

export const VENDOR_ALIAS_PREFIXES = [
  ['@/components/ui/', ['src/vendor/shadcn', 'src/vendor/vengeance', 'src/vendor/aceternity']],
  ['@/registry/new-york/ui/', ['src/vendor/shadcn']],
  ['@/registry/new-york/hooks/', ['src/vendor/shadcn/hooks']],
  [
    '@/hooks/',
    [
      'src/vendor/shadcn/hooks',
      'src/vendor/motion-primitives/hooks',
      'src/vendor/fancy/hooks',
      'src/vendor/vengeance/hooks',
    ],
  ],
  ['@/utils/', ['src/vendor/fancy/utils']],
  ['@/registry/magicui/', ['src/vendor/magicui']],
  ['@/registry/default/ui/', ['src/vendor/cult-ui']],
];

// Single-file aliases that are not a prefix match.
export const VENDOR_ALIAS_FILES = [
  ['@/registry/new-york/lib/utils', 'src/lib/utils.ts'],
  ['@/lib/hugeicons', 'src/vendor/watermelon/lib/hugeicons.ts'],
  ['@/utils/cn', 'src/lib/utils.ts'],
];

const SOURCE = /\.(tsx?)$/;
const NOT_SOURCE = /\.(stories|test|fixture)\.tsx?$|\.d\.ts$/;

/**
 * Exact specifier → absolute file aliases, in a stable order.
 * @param {string} root repository root (absolute)
 * @returns {Array<[string, string]>}
 */
export function vendorAliases(root) {
  const seen = new Map();
  for (const [prefix, folders] of VENDOR_ALIAS_PREFIXES) {
    for (const folder of folders) {
      const dir = path.join(root, folder);
      if (!existsSync(dir)) {
        continue;
      }
      for (const file of readdirSync(dir).sort()) {
        if (!SOURCE.test(file) || NOT_SOURCE.test(file)) {
          continue;
        }
        const specifier = prefix + file.replace(SOURCE, '');
        if (!seen.has(specifier)) {
          seen.set(specifier, path.join(dir, file));
        }
      }
    }
  }
  for (const [specifier, file] of VENDOR_ALIAS_FILES) {
    seen.set(specifier, path.join(root, file));
  }
  return [...seen.entries()];
}
