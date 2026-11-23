// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ShineBorder } from './shine-border';

describe('Magic UI/ShineBorder (vendored, unmodified)', () => {
  it('renders a non-interactive overlay that animates only with motion allowed', () => {
    const { container } = render(<ShineBorder />);
    expect(container.firstElementChild).toHaveClass('pointer-events-none', 'motion-safe:animate-shine');
  });

  it('exposes the border width and duration as CSS custom properties', () => {
    const { container } = render(<ShineBorder borderWidth={3} duration={7} />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.getPropertyValue('--border-width')).toBe('3px');
    expect(el.style.getPropertyValue('--duration')).toBe('7s');
  });

  it('joins an array of shine colors into the gradient', () => {
    const { container } = render(<ShineBorder shineColor={['red', 'blue']} />);
    const image = (container.firstElementChild as HTMLElement).style.backgroundImage;
    expect(image).toMatch(/red,\s*blue/);
  });

  it('lets a caller style override the defaults', () => {
    const { container } = render(<ShineBorder style={{ backgroundSize: '100% 100%' }} />);
    expect((container.firstElementChild as HTMLElement).style.backgroundSize).toBe('100% 100%');
  });

  it('merges a custom className', () => {
    const { container } = render(<ShineBorder className='shine-x' />);
    expect(container.firstElementChild).toHaveClass('shine-x');
  });
});
