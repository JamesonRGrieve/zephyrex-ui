// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FlickeringGrid } from './flickering-grid';

// happy-dom has no 2D canvas context, so the draw loop no-ops; we assert the
// wrapper/canvas structure and prop plumbing rather than drawn pixels.
describe('Magic UI/FlickeringGrid (vendored, unmodified)', () => {
  it('renders a container wrapping a non-interactive canvas', () => {
    const { container } = render(<FlickeringGrid />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.tagName).toBe('DIV');
    const canvas = wrapper.querySelector('canvas');
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveClass('pointer-events-none');
  });

  it('applies utility sizing and merges the className onto the wrapper', () => {
    const { container } = render(<FlickeringGrid className='flicker-x' />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper).toHaveClass('flicker-x');
    expect(wrapper).toHaveClass('h-full');
  });

  it('forwards arbitrary div props to the container', () => {
    const { container } = render(<FlickeringGrid data-testid='flicker' />);
    expect(container.firstElementChild).toHaveAttribute('data-testid', 'flicker');
  });

  it('renders without throwing for a range of grid props', () => {
    expect(() =>
      render(<FlickeringGrid squareSize={6} gridGap={10} flickerChance={0.5} maxOpacity={0.6} color='#ff0000' />),
    ).not.toThrow();
  });
});
