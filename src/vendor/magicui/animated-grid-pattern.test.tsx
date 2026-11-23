// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedGridPattern } from './animated-grid-pattern';

describe('Magic UI/AnimatedGridPattern (vendored, unmodified)', () => {
  it('renders a decorative, non-interactive svg', () => {
    const { container } = render(<AnimatedGridPattern />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveClass('pointer-events-none');
  });

  it('defines a tiling <pattern> sized to width/height', () => {
    const { container } = render(<AnimatedGridPattern width={24} height={32} />);
    const pattern = container.querySelector('pattern');
    expect(pattern).not.toBeNull();
    expect(pattern).toHaveAttribute('width', '24');
    expect(pattern).toHaveAttribute('height', '32');
    expect(pattern).toHaveAttribute('patternUnits', 'userSpaceOnUse');
  });

  it('threads strokeDasharray onto the pattern path', () => {
    const { container } = render(<AnimatedGridPattern strokeDasharray={5} />);
    const path = container.querySelector('pattern path');
    expect(path).toHaveAttribute('stroke-dasharray', '5');
  });

  it('fills a full-size rect referencing the generated pattern', () => {
    const { container } = render(<AnimatedGridPattern />);
    const rect = container.querySelector('rect[fill^="url("]');
    expect(rect).not.toBeNull();
    expect(rect).toHaveAttribute('width', '100%');
    expect(rect).toHaveAttribute('height', '100%');
  });

  it('merges a custom className onto the root svg', () => {
    const { container } = render(<AnimatedGridPattern className='grid-x' />);
    expect(container.querySelector('svg')).toHaveClass('grid-x');
  });
});
