// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CopyButton } from './copy-button';

describe('Vengeance UI/CopyButton (vendored, unmodified)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('copies its code, swaps to the check icon, then resets after 2s', () => {
    vi.useFakeTimers();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    render(<CopyButton code='pnpm add x' className='extra' />);
    const button = screen.getByRole('button', { name: 'Copy' });
    expect(button).toHaveClass('extra');
    expect(button.querySelector('svg')).toHaveClass('lucide-copy');

    fireEvent.click(button);
    expect(writeText).toHaveBeenCalledWith('pnpm add x');
    expect(button.querySelector('svg')).toHaveClass('lucide-check');

    act(() => {
      vi.advanceTimersByTime(1999);
    });
    expect(button.querySelector('svg')).toHaveClass('lucide-check');
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(button.querySelector('svg')).toHaveClass('lucide-copy');
  });

  it('clears the pending reset when unmounted', () => {
    vi.useFakeTimers();
    vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    const clear = vi.spyOn(globalThis, 'clearTimeout');
    const { unmount } = render(<CopyButton code='x' />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    unmount();
    expect(clear).toHaveBeenCalled();
  });
});
