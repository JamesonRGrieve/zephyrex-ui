// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ShootingStars } from './shooting-stars';

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

describe('Aceternity/ShootingStars (vendored, unmodified)', () => {
  it('launches a star at once and colours its trail', () => {
    const { container } = render(<ShootingStars className='ss-x' starColor='#fff' trailColor='#f0f' starWidth={12} starHeight={2} />);
    expect(container.querySelector('svg')).toHaveClass('ss-x');
    const star = container.querySelector('rect') as SVGRectElement;
    expect(star).toHaveAttribute('width', '12');
    expect(star).toHaveAttribute('height', '2');
    expect(star).toHaveAttribute('fill', 'url(#gradient)');
    const stops = container.querySelectorAll('stop');
    expect((stops[0] as SVGStopElement).style.stopColor).toBe('#f0f');
    expect((stops[1] as SVGStopElement).style.stopColor).toBe('#fff');
  });

  it('launches a new star after the delay', () => {
    const { container } = render(<ShootingStars minDelay={100} maxDelay={100} />);
    const first = container.querySelector('rect');
    vi.setSystemTime(Date.now() + 1000);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(container.querySelector('rect')).not.toBe(first);
  });
});
