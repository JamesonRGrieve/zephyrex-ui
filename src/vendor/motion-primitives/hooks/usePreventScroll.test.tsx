// SPDX-License-Identifier: AGPL-3.0-or-later
import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { getScrollParent, isInput, isScrollable, usePreventScroll } from './usePreventScroll';

describe('Motion Primitives/usePreventScroll (vendored, unmodified)', () => {
  it('detects scrollable elements from their overflow style', () => {
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    const plain = document.createElement('div');
    document.body.append(scroller, plain);
    expect(isScrollable(scroller)).toBe(true);
    expect(isScrollable(plain)).toBe(false);
    scroller.remove();
    plain.remove();
  });

  it('finds the nearest scrollable ancestor, or the document', () => {
    const scroller = document.createElement('div');
    scroller.style.overflow = 'scroll';
    const child = document.createElement('span');
    scroller.append(child);
    document.body.append(scroller);
    expect(getScrollParent(child)).toBe(scroller);
    scroller.remove();
    const orphan = document.createElement('span');
    document.body.append(orphan);
    expect([document.scrollingElement, document.documentElement]).toContain(getScrollParent(orphan));
    orphan.remove();
  });

  it('treats only keyboard-raising controls as inputs', () => {
    const text = document.createElement('input');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    expect(isInput(text)).toBe(true);
    expect(isInput(checkbox)).toBe(false);
    expect(isInput(document.createElement('textarea'))).toBe(true);
    expect(isInput(document.createElement('div'))).toBe(false);
  });

  it('mounts and unmounts cleanly, enabled or disabled, off iOS', () => {
    expect(() => {
      renderHook(() => usePreventScroll()).unmount();
      renderHook(() => usePreventScroll({ isDisabled: true })).unmount();
    }).not.toThrow();
  });
});
