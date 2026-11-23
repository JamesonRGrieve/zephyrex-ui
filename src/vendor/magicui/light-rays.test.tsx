// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LightRays } from './light-rays';

describe('Magic UI/LightRays (vendored, unmodified)', () => {
  it('renders a decorative, non-interactive overlay with the ray CSS vars', () => {
    const { container } = render(<LightRays color='rgb(10, 20, 30)' blur={24} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('pointer-events-none');
    expect(root.style.getPropertyValue('--light-rays-color')).toBe('rgb(10, 20, 30)');
    expect(root.style.getPropertyValue('--light-rays-blur')).toBe('24px');
  });

  it('renders one ray element per count', () => {
    const { container } = render(<LightRays count={5} />);
    expect(container.querySelectorAll('[style*="--ray-left"]')).toHaveLength(5);
  });

  it('renders no rays when count is 0', () => {
    const { container } = render(<LightRays count={0} />);
    expect(container.querySelectorAll('[style*="--ray-left"]')).toHaveLength(0);
  });

  it('merges a custom className onto the root', () => {
    const { container } = render(<LightRays className='rays-x' />);
    expect(container.firstElementChild).toHaveClass('rays-x');
  });
});
