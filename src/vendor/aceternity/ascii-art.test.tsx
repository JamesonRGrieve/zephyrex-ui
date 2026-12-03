// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubCanvas, stubImageLoad, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { AsciiArt, AsciiArtStatic } from './ascii-art';

beforeEach(() => {
  stubIntersectionObserver();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/AsciiArt (vendored, unmodified)', () => {
  it('shows a loading state, then the rendered canvas once the image loads', async () => {
    stubCanvas();
    stubImageLoad('load');
    render(<AsciiArt src='photo.png' resolution={10} className='aa-x' />);
    expect(screen.getByText('Loading...')).toHaveClass('aa-x');
    expect(await screen.findByRole('img', { name: 'ASCII art rendering of image' })).toBeInTheDocument();
  });

  it('reports an image that fails to load', async () => {
    stubCanvas();
    stubImageLoad('error');
    render(<AsciiArtStatic src='missing.png' />);
    expect(await screen.findByText('Error: Failed to load image')).toBeInTheDocument();
  });

  it('reports a tainted canvas as a CORS problem', async () => {
    const context = stubCanvas(['getImageData']);
    context.getImageData.mockImplementation(() => {
      throw new Error('tainted');
    });
    stubImageLoad('load');
    render(<AsciiArt src='cross-origin.png' />);
    expect(await screen.findByText('Error: Unable to read image data (CORS issue)')).toBeInTheDocument();
  });

  it('reports a missing 2D context', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    stubImageLoad('load');
    render(<AsciiArt src='photo.png' />);
    expect(await screen.findByText('Error: Canvas context not available')).toBeInTheDocument();
  });
});
