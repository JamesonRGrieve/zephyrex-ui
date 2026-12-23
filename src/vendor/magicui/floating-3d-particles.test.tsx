// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { double, restoreStubs, stubAnimationFrame } from '../../../tests/vendor-stubs';
import { Floating3DParticles } from './floating-3d-particles';

// A 2D context that records the fill colours and dots drawn in each frame.
function recordingContext() {
  const fills: string[] = [];
  const ctx = {
    arc: vi.fn(),
    beginPath: vi.fn(),
    clearRect: vi.fn(),
    fill: vi.fn(),
    setTransform: vi.fn(),
    set fillStyle(value: string) {
      fills.push(value);
    },
  };
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
    () => double<CanvasRenderingContext2D>(ctx),
  );
  return { ctx, fills };
}

const frame = () => {
  act(() => {
    vi.advanceTimersByTime(16);
  });
};

describe('Magic UI/Floating3DParticles (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubAnimationFrame();
  });
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('is a decorative canvas that passes through caller props', () => {
    recordingContext();
    const { container } = render(<Floating3DParticles className='extra' data-testid='field' />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    expect(canvas).toHaveAttribute('data-testid', 'field');
    expect(canvas).toHaveClass('pointer-events-none', 'extra');
  });

  it('draws one dot per particle every frame', () => {
    const { ctx } = recordingContext();
    render(<Floating3DParticles quantity={50} />);
    frame();
    expect(ctx.arc).toHaveBeenCalledTimes(50);
    frame();
    expect(ctx.arc).toHaveBeenCalledTimes(100);
  });

  it('thins the field to a fifth on narrow screens', () => {
    vi.stubGlobal('innerWidth', 500);
    const { ctx } = recordingContext();
    render(<Floating3DParticles quantity={50} />);
    frame();
    expect(ctx.arc).toHaveBeenCalledTimes(10);
  });

  it('paints in the given hex colour, expanding short hex and falling back to violet', () => {
    const { fills } = recordingContext();
    const { rerender } = render(<Floating3DParticles quantity={5} color='#f00' />);
    frame();
    expect(fills.length).toBeGreaterThan(0);
    expect(fills.every((f) => f.startsWith('rgba(255,0,0,'))).toBe(true);
    fills.length = 0;
    // recolouring takes effect on the next frame without respawning
    rerender(<Floating3DParticles quantity={5} color='not-a-colour' />);
    frame();
    expect(fills.every((f) => f.startsWith('rgba(139,92,246,'))).toBe(true);
  });

  it('keeps each particle opacity inside 0 to 1', () => {
    const { fills } = recordingContext();
    render(<Floating3DParticles quantity={40} opacity={0.95} />);
    frame();
    const alphas = fills.map((f) => Number(f.slice(f.lastIndexOf(',') + 1, -1)));
    expect(alphas.every((a) => a >= 0 && a <= 1)).toBe(true);
  });

  it('stops drawing once unmounted', () => {
    const { ctx } = recordingContext();
    const { unmount } = render(<Floating3DParticles quantity={10} />);
    frame();
    unmount();
    const drawn = ctx.arc.mock.calls.length;
    frame();
    frame();
    expect(ctx.arc.mock.calls.length).toBe(drawn);
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });
});
