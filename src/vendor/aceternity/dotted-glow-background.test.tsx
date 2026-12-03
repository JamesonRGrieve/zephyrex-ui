// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { DottedGlowBackground } from './dotted-glow-background';

beforeEach(() => {
  stubAnimationFrame();
  stubIntersectionObserver();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/DottedGlowBackground (vendored, unmodified)', () => {
  it('fills its positioned parent with a full-size canvas', () => {
    stubCanvas();
    const { container } = render(<DottedGlowBackground className='dg-x' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('dg-x');
    expect(root.style.position).toBe('absolute');
    expect((root.querySelector('canvas') as HTMLCanvasElement).style.display).toBe('block');
  });

  it('draws dots every frame and stops listening for resizes on unmount', async () => {
    const context = stubCanvas(['clearRect']);
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<DottedGlowBackground />);
    await vi.waitFor(() => expect(context.clearRect).toHaveBeenCalled());
    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
