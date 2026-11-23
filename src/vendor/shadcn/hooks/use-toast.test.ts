// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { reducer, useToast } from './use-toast';

describe('shadcn/use-toast (vendored, unmodified)', () => {
  it('adds a toast and keeps only the latest (limit 1)', () => {
    const one = reducer({ toasts: [] }, { type: 'ADD_TOAST', toast: { id: '1', title: 'a' } });
    const two = reducer(one, { type: 'ADD_TOAST', toast: { id: '2', title: 'b' } });
    expect(two.toasts.map((t) => t.id)).toEqual(['2']);
  });

  it('updates and removes toasts by id', () => {
    const state = { toasts: [{ id: '1', title: 'a' }] };
    expect(reducer(state, { type: 'UPDATE_TOAST', toast: { id: '1', title: 'z' } }).toasts[0]?.title).toBe('z');
    expect(reducer(state, { type: 'REMOVE_TOAST', toastId: '1' }).toasts).toEqual([]);
  });

  it('closes a toast on dismiss', () => {
    const state = { toasts: [{ id: '1', open: true }] };
    expect(reducer(state, { type: 'DISMISS_TOAST', toastId: '1' }).toasts[0]?.open).toBe(false);
  });

  it('exposes raised toasts through the hook', () => {
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.toast({ title: 'hello' });
    });
    expect(result.current.toasts[0]?.title).toBe('hello');
  });
});
