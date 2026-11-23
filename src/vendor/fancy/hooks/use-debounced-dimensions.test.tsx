// SPDX-License-Identifier: AGPL-3.0-or-later
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useDimensions } from './use-debounced-dimensions';

describe('Fancy/useDimensions, debounced (vendored, unmodified)', () => {
  it('measures the referenced element', async () => {
    const el = document.createElement('div');
    el.getBoundingClientRect = () => ({ width: 64, height: 32, left: 0, top: 0, right: 64, bottom: 32, x: 0, y: 0, toJSON: () => ({}) });
    const ref = { current: el };
    const { result } = renderHook(() => useDimensions(ref));
    await waitFor(() => expect(result.current).toEqual({ width: 64, height: 32 }));
  });
});
