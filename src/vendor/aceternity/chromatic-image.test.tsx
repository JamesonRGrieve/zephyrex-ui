// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubCanvas, stubImageLoad } from '../../../tests/vendor-stubs';
import { ChromaticImage } from './chromatic-image';

afterEach(() => {
  restoreStubs();
});

const canvasOf = (container: HTMLElement) => container.querySelector('canvas') as HTMLCanvasElement;

describe('Aceternity/ChromaticImage (vendored, unmodified)', () => {
  it('shows the plain image until WebGL has the texture, then fades to the canvas', async () => {
    const gl = stubCanvas(['texImage2D']);
    stubImageLoad('load');
    const { container } = render(<ChromaticImage src='photo.png' alt='Photo' className='ci-x'><span>Overlay</span></ChromaticImage>);
    expect(container.firstElementChild).toHaveClass('ci-x');
    expect(screen.getByText('Overlay')).toBeInTheDocument();
    await vi.waitFor(() => expect(screen.getByAltText('Photo')).toHaveClass('opacity-0'));
    expect(canvasOf(container)).toHaveClass('opacity-100');
    expect(gl.texImage2D).toHaveBeenCalled();
  });

  it('keeps the plain image when the texture fails to load', async () => {
    stubCanvas();
    stubImageLoad('error');
    const { container } = render(<ChromaticImage src='missing.png' alt='Photo' />);
    await new Promise((resolve) => {
      setTimeout(resolve, 20);
    });
    expect(screen.getByAltText('Photo')).toHaveClass('opacity-100');
    expect(canvasOf(container)).toHaveClass('opacity-0');
  });

  it('keeps the plain image without WebGL', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    render(<ChromaticImage src='photo.png' alt='Photo' />);
    expect(screen.getByAltText('Photo')).toHaveClass('opacity-100');
  });

  it('releases its GL resources and listeners on unmount', () => {
    const gl = stubCanvas(['deleteProgram', 'deleteTexture']);
    const { container, unmount } = render(<ChromaticImage src='photo.png' alt='Photo' />);
    const root = container.firstElementChild as HTMLElement;
    const remove = vi.spyOn(root, 'removeEventListener');
    unmount();
    expect(gl.deleteProgram).toHaveBeenCalled();
    expect(gl.deleteTexture).toHaveBeenCalled();
    expect(remove).toHaveBeenCalledWith('pointermove', expect.any(Function));
  });
});
