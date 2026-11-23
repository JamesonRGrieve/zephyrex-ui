// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedCircularProgressBar } from './animated-circular-progress-bar';

const COLORS = { gaugePrimaryColor: '#6d28d9', gaugeSecondaryColor: '#e5e5e5' };

describe('Magic UI/AnimatedCircularProgressBar (vendored, unmodified)', () => {
  it('renders the current percent as text and on the data attribute', () => {
    const { container } = render(<AnimatedCircularProgressBar value={50} {...COLORS} />);
    const label = container.querySelector('[data-current-value]');
    expect(label).not.toBeNull();
    expect(label).toHaveAttribute('data-current-value', '50');
    expect(label).toHaveTextContent('50');
  });

  it('maps value through a custom min/max range', () => {
    const { container } = render(<AnimatedCircularProgressBar value={75} min={50} max={100} {...COLORS} />);
    // (75 - 50) / (100 - 50) = 50%
    expect(container.querySelector('[data-current-value]')).toHaveAttribute('data-current-value', '50');
  });

  it('exposes the circle circumference as a CSS custom property', () => {
    const { container } = render(<AnimatedCircularProgressBar value={10} {...COLORS} />);
    const root = container.firstElementChild as HTMLElement;
    const circumference = String(2 * Math.PI * 45);
    expect(root.style.getPropertyValue('--circumference')).toBe(circumference);
  });

  it('drops the secondary arc once the value exceeds 90%', () => {
    const { container: below } = render(<AnimatedCircularProgressBar value={40} {...COLORS} />);
    const { container: above } = render(<AnimatedCircularProgressBar value={95} {...COLORS} />);
    expect(below.querySelectorAll('circle')).toHaveLength(2);
    expect(above.querySelectorAll('circle')).toHaveLength(1);
  });

  it('merges a custom className onto the root', () => {
    const { container } = render(<AnimatedCircularProgressBar value={20} className='gauge-x' {...COLORS} />);
    expect(container.firstElementChild).toHaveClass('gauge-x');
  });
});
