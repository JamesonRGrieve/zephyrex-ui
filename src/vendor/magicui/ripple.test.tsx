// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Ripple } from './ripple';

describe('Magic UI/Ripple (vendored, unmodified)', () => {
  it('renders numCircles concentric circles', () => {
    const { container } = render(<Ripple numCircles={5} />);
    expect(container.querySelectorAll('.animate-ripple')).toHaveLength(5);
  });

  it('grows each circle by 70px from the main size', () => {
    const { container } = render(<Ripple numCircles={3} mainCircleSize={100} />);
    const widths = [...container.querySelectorAll<HTMLElement>('.animate-ripple')].map((el) => el.style.width);
    expect(widths).toEqual(['100px', '170px', '240px']);
  });

  it('fades each successive circle', () => {
    const { container } = render(<Ripple numCircles={2} mainCircleOpacity={0.5} />);
    const [first, second] = [...container.querySelectorAll<HTMLElement>('.animate-ripple')];
    expect(Number(first?.style.opacity)).toBeCloseTo(0.5);
    expect(Number(second?.style.opacity)).toBeCloseTo(0.47);
  });

  it('is a non-interactive overlay that accepts a className and props', () => {
    const { container } = render(<Ripple className='ripple-x' data-testid='rp' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('pointer-events-none', 'ripple-x');
    expect(root.dataset.testid).toBe('rp');
  });
});
