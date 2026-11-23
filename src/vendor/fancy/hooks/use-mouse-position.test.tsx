// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMousePosition } from './use-mouse-position';

describe('Fancy/useMousePosition (vendored, unmodified)', () => {
  it('tracks the pointer in window coordinates without a container', () => {
    const { result } = renderHook(() => useMousePosition());
    act(() => {
      fireEvent.mouseMove(window, { clientX: 30, clientY: 40 });
    });
    expect(result.current).toEqual({ x: 30, y: 40 });
  });

  it('reports positions relative to a container', () => {
    const el = document.createElement('div');
    el.getBoundingClientRect = () => ({ left: 10, top: 20, right: 0, bottom: 0, width: 0, height: 0, x: 10, y: 20, toJSON: () => ({}) });
    const ref = { current: el };
    const { result } = renderHook(() => useMousePosition(ref));
    act(() => {
      fireEvent.mouseMove(window, { clientX: 30, clientY: 40 });
    });
    expect(result.current).toEqual({ x: 20, y: 20 });
  });
});
