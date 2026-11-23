// SPDX-License-Identifier: AGPL-3.0-or-later
import { describe, expect, it } from 'vitest';
import { parsePathToVertices } from './svg-path-to-vertices';

describe('Fancy/parsePathToVertices (vendored, unmodified)', () => {
  it('samples a path into points', () => {
    const points = parsePathToVertices('M0,0 L100,0 L100,100 Z', 10);
    expect(points.length).toBeGreaterThan(10);
    for (const p of points) {
      expect(typeof p.x).toBe('number');
      expect(typeof p.y).toBe('number');
    }
  });

  it('samples more finely with a shorter sample length', () => {
    const coarse = parsePathToVertices('M0,0 L100,0', 25).length;
    const fine = parsePathToVertices('M0,0 L100,0', 5).length;
    expect(fine).toBeGreaterThan(coarse);
  });
});
