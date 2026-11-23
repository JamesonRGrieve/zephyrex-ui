// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RetroGrid } from './retro-grid';

// happy-dom has no WebGL, so these tests exercise the CSS fallback grid.
const root = (container: HTMLElement): HTMLElement => container.firstElementChild as HTMLElement;

describe('Magic UI/RetroGrid (vendored, unmodified)', () => {
  it('renders a non-interactive overlay at the given opacity', () => {
    const { container } = render(<RetroGrid opacity={0.3} />);
    expect(root(container)).toHaveClass('pointer-events-none');
    expect(root(container).style.opacity).toBe('0.3');
  });

  it('shows the CSS fallback grid, which stops scrolling under reduced motion', () => {
    const { container } = render(<RetroGrid />);
    expect(container.querySelectorAll('[data-retro-grid-scroll="true"]')).toHaveLength(2);
    expect(container.querySelector('style')?.textContent).toContain('prefers-reduced-motion: reduce');
  });

  it('tilts the fallback grid by the angle, clamped to 1-89 degrees', () => {
    const tilt = (angle: number): string => {
      const { container } = render(<RetroGrid angle={angle} />);
      return (container.querySelector('[data-retro-grid-scroll]')?.parentElement as HTMLElement).style.transform;
    };
    expect(tilt(40)).toBe('rotateX(40deg)');
    expect(tilt(120)).toBe('rotateX(89deg)');
    expect(tilt(-5)).toBe('rotateX(1deg)');
  });

  it('merges a className and forwards props', () => {
    const { container } = render(<RetroGrid className='grid-x' data-testid='rg' />);
    expect(root(container)).toHaveClass('grid-x');
    expect(root(container).dataset.testid).toBe('rg');
  });

  it('removes its window listener on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<RetroGrid />);
    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
    remove.mockRestore();
  });
});
