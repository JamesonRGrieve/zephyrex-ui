// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubCanvas, stubImageLoad } from '../../../tests/vendor-stubs';
import { PixelatedCanvas } from './pixelated-canvas';

afterEach(() => {
  restoreStubs();
});

const canvas = () => screen.getByRole('img', { name: 'Pixelated rendering of source image' });

describe('Aceternity/PixelatedCanvas (vendored, unmodified)', () => {
  it('sizes the canvas to the requested box once the image loads', async () => {
    stubCanvas();
    stubImageLoad('load');
    render(<PixelatedCanvas src='photo.png' width={120} height={80} interactive={false} className='pc-x' />);
    expect(canvas()).toHaveClass('pc-x');
    await vi.waitFor(() => expect(canvas().style.width).toBe('120px'));
    expect(canvas().style.height).toBe('80px');
  });

  it('logs an image that fails to load', async () => {
    stubCanvas();
    stubImageLoad('error');
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(<PixelatedCanvas src='missing.png' />);
    await vi.waitFor(() => expect(error).toHaveBeenCalledWith('Failed to load image for PixelatedCanvas:', 'missing.png'));
  });

  it('re-sizes on window resize when responsive', async () => {
    stubCanvas();
    stubImageLoad('load');
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<PixelatedCanvas src='photo.png' responsive interactive={false} />);
    expect(add).toHaveBeenCalledWith('resize', expect.any(Function));
    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
