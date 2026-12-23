// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { double, restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import MemoGrid, { CanvasFractalGrid } from './canvas-fractal-grid';

describe('Cult UI/CanvasFractalGrid (vendored, unmodified)', () => {
  let context: ReturnType<typeof stubCanvas>;
  beforeEach(() => {
    stubAnimationFrame();
    context = stubCanvas(['arc', 'clearRect']);
  });
  afterEach(restoreStubs);

  const glows = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('.rounded-full')];

  it('fills the window with a dot canvas under noise and a pointer glow', async () => {
    // The grid clears `ctx.canvas`, so the shared stub context reports the canvas it belongs to.
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function (this: HTMLCanvasElement) {
      return double<CanvasRenderingContext2D>(
        new Proxy(context, {
          get: (target, key) => (key === 'canvas' ? this : Reflect.get(target, key)),
        }),
      );
    });
    const { container } = render(<MemoGrid />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    expect([canvas.width, canvas.height]).toEqual([window.innerWidth, window.innerHeight]);
    expect(canvas.style.mixBlendMode).toBe('multiply');
    expect(container.querySelector('filter#noise feTurbulence')).not.toBeNull();
    expect((container.querySelector('.mix-blend-overlay') as HTMLElement).style.opacity).toBe('0.03');
    expect(glows(container)).toHaveLength(2);
    await waitFor(() => expect(context.clearRect).toHaveBeenCalledWith(0, 0, window.innerWidth, window.innerHeight));
    expect(context.arc).toHaveBeenCalledWith(expect.any(Number), expect.any(Number), 2, 0, Math.PI * 2);
  });

  it('moves the glow to follow the pointer across the container', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 200, height: 100 } as DOMRect);
    const { container } = render(<CanvasFractalGrid />);
    act(() => {
      fireEvent.mouseMove(window, { clientX: 100, clientY: 25 });
    });
    for (const glow of glows(container)) {
      expect(glow.style.left).toBe('50%');
      expect(glow.style.top).toBe('25%');
    }
  });

  it('shrinks and spreads the dots on a phone-width window', async () => {
    vi.stubGlobal('innerWidth', 500);
    render(<CanvasFractalGrid dotSize={8} />);
    await waitFor(() => expect(context.arc).toHaveBeenCalledWith(expect.any(Number), expect.any(Number), 3, 0, Math.PI * 2));
  });

  it('drops the noise and glow layers, or adds the gradient wash, on request', () => {
    const { container, rerender } = render(<CanvasFractalGrid enableNoise={false} enableMouseGlow={false} />);
    expect(container.querySelector('.mix-blend-overlay')).toBeNull();
    expect(glows(container)).toHaveLength(0);
    rerender(<CanvasFractalGrid enableGradient />);
    const wash = [...container.querySelectorAll<HTMLElement>('div')].find((div) => div.style.mixBlendMode === 'overlay');
    expect(wash).toBeDefined();
  });
});
