// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InteractiveGridPattern } from './interactive-grid-pattern';

describe('Magic UI/InteractiveGridPattern (vendored, unmodified)', () => {
  it('renders one rect per grid cell', () => {
    const { container } = render(<InteractiveGridPattern squares={[3, 2]} />);
    expect(container.querySelectorAll('rect')).toHaveLength(6);
  });

  it('sizes the svg from the cell size and grid dimensions', () => {
    const { container } = render(<InteractiveGridPattern width={40} height={30} squares={[4, 2]} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '160');
    expect(svg).toHaveAttribute('height', '60');
  });

  it('fills a square on hover and clears it on leave', () => {
    const { container } = render(<InteractiveGridPattern squares={[2, 2]} />);
    const rect = container.querySelector('rect') as SVGRectElement;
    expect(rect).toHaveClass('fill-transparent');
    fireEvent.mouseEnter(rect);
    expect(rect).toHaveClass('fill-gray-300/30');
    fireEvent.mouseLeave(rect);
    expect(rect).toHaveClass('fill-transparent');
  });

  it('applies squaresClassName to each square', () => {
    const { container } = render(<InteractiveGridPattern squares={[2, 2]} squaresClassName='square-x' />);
    for (const rect of container.querySelectorAll('rect')) {
      expect(rect).toHaveClass('square-x');
    }
  });

  it('merges a custom className onto the svg', () => {
    const { container } = render(<InteractiveGridPattern squares={[2, 2]} className='grid-x' />);
    expect(container.querySelector('svg')).toHaveClass('grid-x');
  });
});
