// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import LogoCarousel from './logo-carousel';

// A random draw just under 1 makes the shuffle swap every logo with itself, so the order is
// upstream's: column 0 gets the odd ids (Apple, Vercel, …), column 1 the even ones (Supabase, …).
const APPLE = '0 0 814 1000';
const VERCEL = '0 0 256 222';
const SUPABASE = '0 0 109 113';

const columns = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('.relative.h-14')];
const shownLogo = (column: HTMLElement | undefined) => column?.querySelector('svg')?.getAttribute('viewBox');

describe('Cult UI/LogoCarousel (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('splits the logos into two columns that each show one logo', () => {
    const { container } = render(<LogoCarousel />);
    const [first, second] = columns(container);
    expect(columns(container)).toHaveLength(2);
    expect(shownLogo(first)).toBe(APPLE);
    expect(shownLogo(second)).toBe(SUPABASE);
    expect(first?.querySelector('svg')).toHaveClass('h-20', 'max-h-[80%]');
  });

  it('builds as many columns as asked for', () => {
    const { container } = render(<LogoCarousel columnCount={4} />);
    expect(columns(container)).toHaveLength(4);
    for (const column of columns(container)) {
      expect(column.querySelectorAll('svg')).toHaveLength(1);
    }
  });

  it('moves each column to its next logo every two seconds', async () => {
    const { container } = render(<LogoCarousel />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    await waitFor(() => expect(shownLogo(columns(container)[0])).toBe(VERCEL));
  });

  it('stops its clock on unmount', () => {
    const { unmount } = render(<LogoCarousel />);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
