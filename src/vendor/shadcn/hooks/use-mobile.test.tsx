// SPDX-License-Identifier: AGPL-3.0-or-later
import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useIsMobile } from './use-mobile';

describe('shadcn/use-mobile (vendored, unmodified)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('is true below the 768px breakpoint', () => {
    vi.stubGlobal('innerWidth', 500);
    expect(renderHook(() => useIsMobile()).result.current).toBe(true);
  });

  it('is false at desktop widths', () => {
    vi.stubGlobal('innerWidth', 1280);
    expect(renderHook(() => useIsMobile()).result.current).toBe(false);
  });
});
