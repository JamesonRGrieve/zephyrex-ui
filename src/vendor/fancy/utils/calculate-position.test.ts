// SPDX-License-Identifier: AGPL-3.0-or-later
import { describe, expect, it } from 'vitest';
import { calculatePosition } from './calculate-position';

describe('Fancy/calculatePosition (vendored, unmodified)', () => {
  it('resolves a percentage of the container', () => {
    expect(calculatePosition('25%', 400, 50)).toBe(100);
  });

  it('passes pixel values through', () => {
    expect(calculatePosition(42, 400, 50)).toBe(42);
  });

  it('centres the element when no value is given', () => {
    expect(calculatePosition(undefined, 400, 100)).toBe(150);
  });
});
