// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StripeBgGuides } from './stripe-bg-guides';

const lines = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('.w-px')];
const glows = (container: HTMLElement) => container.querySelectorAll('.w-px > div').length;

describe('Cult UI/StripeBgGuides (vendored, unmodified)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('draws four dashed guides behind the page with a glow in each', () => {
    const { container } = render(<StripeBgGuides />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect(root).toHaveClass('fixed');
    expect(root.style.zIndex).toBe('-1');
    expect(lines(container)).toHaveLength(4);
    expect(lines(container)[0]).toHaveClass('left-0');
    expect(lines(container)[3]).toHaveClass('right-0');
    expect(lines(container)[1].style.backgroundImage).toContain('linear-gradient');
    expect(glows(container)).toBe(4);
  });

  it('draws solid lines, a contained layer and no glows when static', () => {
    const { container } = render(<StripeBgGuides columnCount={3} solidLines={[2]} contained animated={false} darkMode />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('absolute');
    expect(root.style.zIndex).toBe('0');
    expect(lines(container)[1]).toHaveClass('bg-gray-300');
    expect(glows(container)).toBe(0);
  });

  it('caps the randomly active columns on each interval', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    vi.spyOn(Math, 'random').mockReturnValue(0.1);
    const { container } = render(<StripeBgGuides columnCount={6} maxActiveColumns={2} randomInterval={1000} />);
    expect(glows(container)).toBe(6);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    await waitFor(() => expect(glows(container)).toBe(2));
  });

  it('derives the column count from the window width when responsive', () => {
    const { container } = render(<StripeBgGuides responsive minColumnWidth='256px' />);
    expect(lines(container)).toHaveLength(Math.max(Math.floor(window.innerWidth / 256), 1));
  });
});
