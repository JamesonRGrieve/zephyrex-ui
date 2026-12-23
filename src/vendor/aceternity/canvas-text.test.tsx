// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import { CanvasText as AceternityCanvasText } from './canvas-text';

// Upstream's default `colors` is a fresh array each render, which re-runs its colour
// effect forever; a stable array (as any real caller passes) avoids that loop.
const COLORS = ['#ff6b6b', '#4ecdc4'];

beforeEach(() => {
  stubAnimationFrame();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/CanvasText (vendored, unmodified)', () => {
  it('labels the canvas with its text and keeps an invisible copy for layout', () => {
    stubCanvas();
    render(<AceternityCanvasText text='zephyrex' className='ct-x' colors={COLORS} />);
    const canvas = screen.getByRole('img', { name: 'zephyrex' });
    expect(canvas.parentElement).toHaveClass('ct-x');
    expect(screen.getByText('zephyrex')).toHaveClass('invisible');
  });

  it('falls back to 400x200 when the text has no layout size', () => {
    stubCanvas();
    render(<AceternityCanvasText text='zephyrex' colors={COLORS} />);
    const canvas = screen.getByRole('img', { name: 'zephyrex' });
    expect(canvas.style.width).toBe('400px');
    expect(canvas.style.height).toBe('200px');
  });

  it('paints the text and its animated lines frame by frame', async () => {
    const context = stubCanvas(['fillText', 'stroke']);
    render(<AceternityCanvasText text='zephyrex' colors={COLORS} />);
    await vi.waitFor(() => expect(context.fillText).toHaveBeenCalledWith('zephyrex', expect.any(Number), expect.any(Number)));
    expect(context.stroke).toHaveBeenCalled();
  });

  it('stretches over its parent in overlay mode', () => {
    stubCanvas();
    render(<AceternityCanvasText text='zx' overlay colors={COLORS} />);
    expect(screen.getByRole('img', { name: 'zx' }).parentElement).toHaveClass('absolute', 'inset-0');
  });
});
