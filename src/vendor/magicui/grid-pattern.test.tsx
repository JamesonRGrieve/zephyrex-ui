// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GridPattern } from './grid-pattern';

describe('Magic UI/GridPattern (vendored, unmodified)', () => {
  it('renders a decorative, non-interactive svg', () => {
    const { container } = render(<GridPattern />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveClass('pointer-events-none');
  });

  it('defines a tiling pattern sized to width/height', () => {
    const { container } = render(<GridPattern width={24} height={32} />);
    const pattern = container.querySelector('pattern');
    expect(pattern).toHaveAttribute('width', '24');
    expect(pattern).toHaveAttribute('height', '32');
  });

  it('threads the strokeDasharray onto the pattern path', () => {
    const { container } = render(<GridPattern strokeDasharray='4 2' />);
    expect(container.querySelector('pattern path')).toHaveAttribute('stroke-dasharray', '4 2');
  });

  it('renders one highlighted rect per entry in squares', () => {
    const { container } = render(
      <GridPattern
        squares={[
          [0, 0],
          [1, 2],
          [3, 4],
        ]}
      />,
    );
    // the full-cover rect plus one rect per highlighted square
    const rects = container.querySelectorAll('rect');
    expect(rects.length).toBe(4);
  });

  it('merges a custom className onto the svg', () => {
    const { container } = render(<GridPattern className='grid-x' />);
    expect(container.querySelector('svg')).toHaveClass('grid-x');
  });
});
