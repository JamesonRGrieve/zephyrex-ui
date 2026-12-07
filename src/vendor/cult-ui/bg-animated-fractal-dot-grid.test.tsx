// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import DefaultGrid, { FractalDotGrid } from './bg-animated-fractal-dot-grid';

describe('Cult UI/FractalDotGrid (vendored, unmodified)', () => {
  afterEach(restoreStubs);

  it('sizes its canvas to the window and redraws it each frame', async () => {
    const ctx = stubCanvas(['clearRect']);
    stubAnimationFrame();
    const { container } = render(<FractalDotGrid />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    expect(canvas.width).toBe(window.innerWidth);
    expect(canvas.height).toBe(window.innerHeight);
    expect(canvas.style.mixBlendMode).toBe('multiply');
    await waitFor(() => expect(ctx.clearRect).toHaveBeenCalled());
  });

  it('adds the noise overlay and follows the pointer with its glow', () => {
    stubCanvas();
    const { container } = render(<DefaultGrid noiseOpacity={0.1} />);
    const root = container.firstElementChild as HTMLElement;
    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 200, height: 100 } as DOMRect);
    expect(container.querySelector('filter#noise')).not.toBeNull();
    expect((container.querySelector('.mix-blend-overlay') as HTMLElement).style.opacity).toBe('0.1');
    fireEvent.mouseMove(window, { clientX: 50, clientY: 25 });
    const glow = container.querySelector('.h-40.w-40') as HTMLElement;
    expect(glow.style.left).toBe('25%');
    expect(glow.style.top).toBe('25%');
  });

  it('can drop the noise and the glow, and resizes with the window', () => {
    stubCanvas();
    const { container } = render(<FractalDotGrid enableNoise={false} enableMouseGlow={false} />);
    expect(container.querySelector('filter#noise')).toBeNull();
    expect(container.querySelector('.h-40.w-40')).toBeNull();
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 640 });
    fireEvent(window, new Event('resize'));
    expect(canvas.width).toBe(640);
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1024 });
  });
});
