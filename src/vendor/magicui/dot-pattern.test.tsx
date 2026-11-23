// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DotPattern } from './dot-pattern';

describe('Magic UI/DotPattern (vendored, unmodified)', () => {
  it('renders a decorative, non-interactive svg', () => {
    const { container } = render(<DotPattern />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveClass('pointer-events-none');
  });

  it('defines a radial gradient for the glow variant', () => {
    const { container } = render(<DotPattern glow />);
    const gradient = container.querySelector('radialGradient');
    expect(gradient).not.toBeNull();
    expect(gradient?.querySelectorAll('stop')).toHaveLength(2);
  });

  it('merges a custom className onto the svg', () => {
    const { container } = render(<DotPattern className='dots-x' />);
    expect(container.querySelector('svg')).toHaveClass('dots-x');
  });

  it('forwards arbitrary svg props', () => {
    const { container } = render(<DotPattern data-testid='dots' />);
    expect(container.querySelector('svg')).toHaveAttribute('data-testid', 'dots');
  });
});
