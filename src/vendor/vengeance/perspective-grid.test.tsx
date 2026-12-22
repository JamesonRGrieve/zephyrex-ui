// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PerspectiveGrid } from './perspective-grid';

describe('Vengeance UI/PerspectiveGrid (vendored, unmodified)', () => {
  it('lays out gridSize × gridSize tiles once mounted', () => {
    const { container } = render(<PerspectiveGrid gridSize={5} className='extra' />);
    expect(container.firstElementChild).toHaveClass('extra');
    expect(container.querySelectorAll('.tile')).toHaveLength(25);
    const grid = container.querySelector<HTMLElement>('.grid');
    expect(grid?.style.gridTemplateColumns).toBe('repeat(5, 1fr)');
    expect(grid?.style.gridTemplateRows).toBe('repeat(5, 1fr)');
  });

  it('defaults to a 40 × 40 grid', () => {
    const { container } = render(<PerspectiveGrid />);
    expect(container.querySelectorAll('.tile')).toHaveLength(1600);
  });

  it('draws the fade overlay at the given radius, or none when disabled', () => {
    const { container, rerender } = render(<PerspectiveGrid gridSize={2} fadeRadius={60} />);
    const overlay = container.querySelector<HTMLElement>('.pointer-events-none');
    expect(overlay?.getAttribute('style')).toContain('var(--fade-stop) 60%');
    rerender(<PerspectiveGrid gridSize={2} showOverlay={false} />);
    expect(container.querySelector('.pointer-events-none')).toBeNull();
  });
});
