// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import { TwistingRibbon } from './twisting-ribbon';

describe('Vengeance UI/TwistingRibbon (vendored, unmodified)', () => {
  let context: Record<string, Mock>;

  beforeEach(() => {
    vi.useFakeTimers();
    context = stubCanvas(['clearRect', 'fill', 'stroke', 'scale']);
    stubAnimationFrame();
  });
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
  });

  it('draws a shadow and a face quad per segment every frame', () => {
    const { container } = render(<TwistingRibbon segments={8} className='h-40' />);
    expect(container.firstElementChild).toHaveClass('h-40');
    expect(container.querySelector('canvas')).not.toBeNull();
    // the first frame renders synchronously on mount
    expect(context.clearRect).toHaveBeenCalledTimes(1);
    expect(context.fill).toHaveBeenCalledTimes(16);
    expect(context.scale).toHaveBeenCalledWith(window.devicePixelRatio, window.devicePixelRatio);

    act(() => {
      vi.advanceTimersByTime(16);
    });
    expect(context.clearRect).toHaveBeenCalledTimes(2);
    expect(context.fill).toHaveBeenCalledTimes(32);
  });

  it('strokes both edges only where the ribbon is not edge-on', () => {
    render(<TwistingRibbon segments={8} />);
    const strokes = context.stroke.mock.calls.length;
    expect(strokes % 2).toBe(0);
    expect(strokes).toBeGreaterThan(0);
    expect(strokes).toBeLessThanOrEqual(16);
  });

  it('rescales the canvas on window resize and stops everything on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<TwistingRibbon segments={4} />);
    context.scale.mockClear();
    window.dispatchEvent(new Event('resize'));
    expect(context.scale).toHaveBeenCalledTimes(1);

    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
    context.clearRect.mockClear();
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(context.clearRect).not.toHaveBeenCalled();
  });
});
