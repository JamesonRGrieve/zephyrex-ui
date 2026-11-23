// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GlyphMatrix } from './glyph-matrix';

// happy-dom has no 2D canvas context, so the render loop no-ops; we assert the
// canvas element, its accessibility flag, and prop plumbing.
describe('Magic UI/GlyphMatrix (vendored, unmodified)', () => {
  it('renders a decorative, non-interactive canvas', () => {
    const { container } = render(<GlyphMatrix />);
    const canvas = container.querySelector('canvas');
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(canvas).toHaveClass('pointer-events-none');
  });

  it('renders the canvas as a full-size block element', () => {
    const { container } = render(<GlyphMatrix />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    expect(canvas.style.width).toBe('100%');
    expect(canvas.style.display).toBe('block');
  });

  it('merges a custom className onto the canvas', () => {
    const { container } = render(<GlyphMatrix className='glyphs-x' />);
    expect(container.querySelector('canvas')).toHaveClass('glyphs-x');
  });

  it('renders without throwing across glyph/cell configurations', () => {
    expect(() => render(<GlyphMatrix glyphs='ABC' cellSize={20} mutationRate={0.1} color='#ffffff' />)).not.toThrow();
  });
});
