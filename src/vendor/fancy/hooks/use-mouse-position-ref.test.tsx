// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMousePositionRef } from './use-mouse-position-ref';

describe('Fancy/useMousePositionRef (vendored, unmodified)', () => {
  it('keeps the latest pointer position in a ref', () => {
    const { result } = renderHook(() => useMousePositionRef());
    act(() => {
      fireEvent.mouseMove(window, { clientX: 7, clientY: 9 });
    });
    expect(result.current.current).toEqual({ x: 7, y: 9 });
  });
});
