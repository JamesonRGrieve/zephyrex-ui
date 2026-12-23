// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import { StarsBackground } from './stars-background';

/** One shared 2D context whose clearRect the test can watch. */
function watchedContext(): ReturnType<typeof vi.fn> {
  const clearRect = vi.fn();
  const ctx = new Proxy({}, { get: (_target, key) => (key === 'clearRect' ? clearRect : vi.fn()), set: () => true });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as CanvasRenderingContext2D);
  return clearRect;
}

beforeEach(() => {
  stubCanvas();
  stubAnimationFrame();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/StarsBackground (vendored, unmodified)', () => {
  it('renders a canvas and paints stars every frame', async () => {
    const clearRect = watchedContext();
    const { container } = render(<StarsBackground className='sb-x' />);
    expect(container.querySelector('canvas')).toHaveClass('sb-x');
    await vi.waitFor(() => expect(clearRect).toHaveBeenCalled());
  });

  it('observes its canvas for resizes', () => {
    const observe = vi.fn();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = observe;
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );
    const { container } = render(<StarsBackground />);
    expect(observe).toHaveBeenCalledWith(container.querySelector('canvas'));
  });
});
