// SPDX-License-Identifier: AGPL-3.0-or-later
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useDimensions } from './use-dimensions';

const sized = (width: number, height: number): HTMLDivElement => {
  const el = document.createElement('div');
  el.getBoundingClientRect = () => ({ width, height, left: 0, top: 0, right: width, bottom: height, x: 0, y: 0, toJSON: () => ({}) });
  return el;
};

describe('Fancy/useDimensions (vendored, unmodified)', () => {
  it('measures the referenced element', () => {
    const ref = { current: sized(120, 80) };
    const { result } = renderHook(() => useDimensions(ref));
    expect(result.current).toEqual({ width: 120, height: 80 });
  });

  it('stays zero without an element', () => {
    const ref = { current: null };
    const { result } = renderHook(() => useDimensions(ref));
    expect(result.current).toEqual({ width: 0, height: 0 });
  });
});
