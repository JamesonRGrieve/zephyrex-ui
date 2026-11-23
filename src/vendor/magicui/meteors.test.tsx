// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Meteors } from './meteors';

describe('Magic UI/Meteors (vendored, unmodified)', () => {
  it('renders the requested number of meteors after mount', () => {
    const { container } = render(<Meteors number={7} />);
    expect(container.querySelectorAll('span.animate-meteor')).toHaveLength(7);
  });

  it('gives every meteor a tail element', () => {
    const { container } = render(<Meteors number={3} />);
    for (const meteor of container.querySelectorAll('span.animate-meteor')) {
      expect(meteor.querySelector('div')).not.toBeNull();
    }
  });

  it('publishes the negated angle as a CSS custom property', () => {
    const { container } = render(<Meteors number={1} angle={90} />);
    const meteor = container.querySelector('span.animate-meteor') as HTMLElement;
    expect(meteor.style.getPropertyValue('--angle')).toBe('-90deg');
  });

  it('keeps the animation duration within the configured range', () => {
    const { container } = render(<Meteors number={10} minDuration={3} maxDuration={4} />);
    for (const meteor of container.querySelectorAll<HTMLElement>('span.animate-meteor')) {
      expect(meteor.style.animationDuration).toBe('3s');
    }
  });

  it('merges a custom className onto each meteor', () => {
    const { container } = render(<Meteors number={2} className='meteor-x' />);
    expect(container.querySelectorAll('.meteor-x')).toHaveLength(2);
  });
});
