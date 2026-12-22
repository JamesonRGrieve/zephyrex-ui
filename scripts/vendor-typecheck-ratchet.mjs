#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Vendor typecheck ratchet. Runs `tsc -p tsconfig.vendor-tests-full.json`, which checks the vendored sources
 * together with their tests, stories and the shared helpers under tests/, and compares every error against
 * .vendor-typecheck-baseline.
 *
 * The baseline lists each known error as `<file> TS<code>` with a count, so a fixed error can't make room for a new
 * one elsewhere, and line moves inside a file don't matter. The run fails when any file/code pair has more errors
 * than its baseline entry, and when tsc crashes: tsc exits 0 when clean and 2 when it reports errors; any other exit
 * is a crash, whose empty output would otherwise read as zero errors.
 *
 * Usage: node scripts/vendor-typecheck-ratchet.mjs [--update]
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const TAG = '[vendor-typecheck-ratchet]';
const BASELINE = '.vendor-typecheck-baseline';
const ERROR_LINE = /^(.+?)\(\d+,\d+\): error (TS\d+):/;

const run = spawnSync('./node_modules/.bin/tsc', ['-p', 'tsconfig.vendor-tests-full.json', '--pretty', 'false'], {
  encoding: 'utf8',
  maxBuffer: 128 * 1024 * 1024,
});
if (run.status !== 0 && run.status !== 2) {
  console.error(`${TAG} FAIL: tsc crashed (exit ${run.status ?? run.signal}).`);
  console.error(`${run.stdout}${run.stderr}`.slice(-4000));
  process.exit(2);
}

/** @param {string} text */
const count = (text) => {
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const line of text.split('\n')) {
    const match = ERROR_LINE.exec(line);
    if (match) {
      const key = `${match[1]} ${match[2]}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return counts;
};

const current = count(run.stdout);
const total = [...current.values()].reduce((sum, n) => sum + n, 0);
if (run.status === 2 && total === 0) {
  console.error(`${TAG} FAIL: tsc reported errors this script could not parse.`);
  console.error(run.stdout.slice(-4000));
  process.exit(2);
}

const serialize = (counts) =>
  [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, n]) => `${n} ${key}\n`)
    .join('');

if (process.argv.includes('--update') || !existsSync(BASELINE)) {
  writeFileSync(BASELINE, serialize(current), 'utf8');
  console.log(`${TAG} baseline written: ${total} errors.`);
  process.exit(0);
}

/** @type {Map<string, number>} */
const baseline = new Map();
for (const line of readFileSync(BASELINE, 'utf8').split('\n')) {
  const match = /^(\d+) (.+)$/.exec(line);
  if (match) {
    baseline.set(match[2], Number(match[1]));
  }
}

const regressions = [...current.entries()].filter(([key, n]) => n > (baseline.get(key) ?? 0));
if (regressions.length > 0) {
  console.error(`${TAG} FAIL: new vendor typecheck errors:`);
  for (const line of run.stdout.split('\n')) {
    const match = ERROR_LINE.exec(line);
    if (match && regressions.some(([key]) => key === `${match[1]} ${match[2]}`)) {
      console.error(`  ${line}`);
    }
  }
  process.exit(1);
}

const was = [...baseline.values()].reduce((sum, n) => sum + n, 0);
if (total < was) {
  console.log(`${TAG} OK: ${total} errors (was ${was}). Lower the baseline: pnpm vendor:typecheck:ratchet:update`);
} else {
  console.log(`${TAG} OK: ${total} errors (unchanged).`);
}
