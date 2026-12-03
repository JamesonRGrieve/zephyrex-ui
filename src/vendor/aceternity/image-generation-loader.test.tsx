// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { ImageGenerationLoader } from './image-generation-loader';

beforeEach(() => {
  stubAnimationFrame();
  stubIntersectionObserver();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/ImageGenerationLoader (vendored, unmodified)', () => {
  it('stacks a tinted overlay over a decorative canvas', () => {
    stubCanvas();
    const { container } = render(<ImageGenerationLoader className='igl-x' colors={['#000000', '#ff0000']} overlayOpacity={0.5} />);
    const [overlay, canvas] = Array.from(container.children) as HTMLElement[];
    expect(overlay).toHaveAttribute('aria-hidden', 'true');
    expect(overlay.style.getPropertyValue('--loader-overlay-color')).toBe('#ff0000');
    expect(overlay.style.opacity).toBe('0.5');
    expect(canvas.tagName).toBe('CANVAS');
    expect(canvas).toHaveClass('igl-x');
  });

  it('paints cells while in view and stops observing on unmount', async () => {
    const context = stubCanvas(['fillRect']);
    const disconnect = vi.spyOn(ResizeObserver.prototype, 'disconnect');
    const { unmount } = render(<ImageGenerationLoader text='Hi' effect='wave' />);
    await vi.waitFor(() => expect(context.fillRect).toHaveBeenCalled());
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
