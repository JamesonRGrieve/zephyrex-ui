#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Per-file subpath exports check (#309): `@zephyrex/ui/<source>/<component>`.
 *
 * Run after `compile:vendor`. For every shipped vendored file (src/vendor/<source>/**, less stories, tests and
 * fixtures) it resolves `./<source>/<path>` through package.json `exports` the way Node does (exact key, else the
 * longest matching `*` pattern) and fails when:
 *   - a vendor source directory has no `./<source>/*` export, or the subpath falls through to another key;
 *   - the resolved `.js` or `.d.ts` is missing from dist/;
 *   - an emitted file still imports a `@/` path alias (tsc-alias did not rewrite it).
 *
 * Usage: node scripts/exports-check.mjs
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const VENDOR = 'src/vendor';
const SHIPPED = /\.(ts|tsx)$/;
const NOT_SHIPPED = /\.(stories|test)\.(ts|tsx)$|\.fixture\.ts$|\.d\.ts$/;
const { exports: exportsMap } = JSON.parse(readFileSync('package.json', 'utf8'));

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

// Node's PACKAGE_EXPORTS_RESOLVE for a subpath: an exact key, else the pattern key with the longest prefix.
const resolve = (subpath) => {
  if (exportsMap[subpath]) return { key: subpath, target: exportsMap[subpath], match: '' };
  let best = null;
  for (const key of Object.keys(exportsMap)) {
    const star = key.indexOf('*');
    if (star === -1) continue;
    const [prefix, suffix] = [key.slice(0, star), key.slice(star + 1)];
    if (!subpath.startsWith(prefix) || !subpath.endsWith(suffix) || subpath.length < key.length - 1) continue;
    if (!best || prefix.length > best.prefix.length) {
      best = { key, prefix, target: exportsMap[key], match: subpath.slice(prefix.length, subpath.length - suffix.length) };
    }
  }
  return best;
};

const problems = [];
let checked = 0;
const sources = readdirSync(VENDOR).filter((name) => statSync(join(VENDOR, name)).isDirectory());

for (const source of sources) {
  if (!exportsMap[`./${source}/*`]) problems.push(`${source}: no "./${source}/*" export`);
  for (const file of walk(join(VENDOR, source))) {
    if (!SHIPPED.test(file) || NOT_SHIPPED.test(file)) continue;
    const rel = relative(join(VENDOR, source), file).split(sep).join('/').replace(SHIPPED, '');
    const subpath = `./${source}/${rel}`;
    const hit = resolve(subpath);
    checked += 1;
    if (!hit || hit.key !== `./${source}/*`) {
      problems.push(`${subpath}: resolves through ${hit ? hit.key : 'nothing'}`);
      continue;
    }
    for (const condition of ['types', 'default']) {
      const target = hit.target[condition].replace('*', hit.match);
      if (!existsSync(target)) problems.push(`${subpath}: ${condition} target ${target} missing`);
      else if (/from ['"]@\/|import\(['"]@\/|require\(['"]@\//.test(readFileSync(target, 'utf8'))) {
        problems.push(`${subpath}: ${target} still imports an @/ alias`);
      }
    }
  }
}

console.log(`[exports-check] ${checked} subpaths across ${sources.length} sources, ${problems.length} problems`);
for (const problem of problems) console.log(`  ${problem}`);
process.exit(problems.length ? 1 : 0);
