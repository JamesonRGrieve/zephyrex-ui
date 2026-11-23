// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WarpBackground } from './warp-background';

describe('Magic UI/WarpBackground (vendored, unmodified)', () => {
  it('renders its children above the warp grid', () => {
    render(
      <WarpBackground>
        <p>inside</p>
      </WarpBackground>,
    );
    expect(screen.getByText('inside')).toBeInTheDocument();
  });

  it('renders beamsPerSide beams on each of the four sides', () => {
    const { container } = render(
      <WarpBackground beamsPerSide={2}>
        <p>x</p>
      </WarpBackground>,
    );
    expect(container.querySelectorAll('[class*="aspect-[1/var(--aspect-ratio)]"]')).toHaveLength(8);
  });

  it('publishes perspective, grid colour and beam size on the grid', () => {
    const { container } = render(
      <WarpBackground perspective={200} gridColor='red' beamSize={4}>
        <p>x</p>
      </WarpBackground>,
    );
    const grid = (container.firstElementChild as HTMLElement).firstElementChild as HTMLElement;
    expect(grid.style.getPropertyValue('--perspective')).toBe('200px');
    expect(grid.style.getPropertyValue('--grid-color')).toBe('red');
    expect(grid.style.getPropertyValue('--beam-size')).toBe('4%');
  });

  it('merges a className and forwards props to the root', () => {
    const { container } = render(
      <WarpBackground className='warp-x' data-testid='warp'>
        <p>x</p>
      </WarpBackground>,
    );
    expect(container.firstElementChild).toHaveClass('warp-x');
    expect(screen.getByTestId('warp')).toBeInTheDocument();
  });
});
