// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubCanvas, stubImageLoad, stubResizeObserver } from '../../../tests/vendor-stubs';
import DitherShaderDefault, { DitherShader } from './dither-shader';

afterEach(() => {
  restoreStubs();
});

describe('Aceternity/DitherShader (vendored, unmodified)', () => {
  it('renders a labelled, pixelated canvas inside a sized wrapper', () => {
    stubCanvas();
    render(<DitherShader src='photo.png' className='ds-x' />);
    const canvas = screen.getByRole('img', { name: 'Dithered image' });
    expect(canvas.style.imageRendering).toBe('pixelated');
    expect(canvas.parentElement).toHaveClass('ds-x');
  });

  it('exports the same component as its default', () => {
    expect(DitherShaderDefault).toBe(DitherShader);
  });

  it('dithers the image once its box has a size', async () => {
    const context = stubCanvas(['fillRect']);
    stubResizeObserver(40, 30);
    stubImageLoad('load');
    render(<DitherShader src='photo.png' backgroundColor='#000' />);
    const canvas = screen.getByRole('img', { name: 'Dithered image' }) as HTMLCanvasElement;
    await vi.waitFor(() => expect(context.fillRect).toHaveBeenCalled());
    expect(canvas.width).toBe(40 * window.devicePixelRatio);
  });

  it('logs an image that fails to load', async () => {
    stubCanvas();
    stubResizeObserver(40, 30);
    stubImageLoad('error');
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(<DitherShader src='missing.png' />);
    await vi.waitFor(() => expect(error).toHaveBeenCalledWith('Failed to load image for DitherShader:', 'missing.png'));
  });
});
