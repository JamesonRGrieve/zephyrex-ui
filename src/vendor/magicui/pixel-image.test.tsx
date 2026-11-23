// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PixelImage } from './pixel-image';

describe('Magic UI/PixelImage (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('cuts the image into rows × cols pieces for the chosen grid', () => {
    render(<PixelImage src='/a.png' grid='8x3' />);
    expect(screen.getAllByRole('img')).toHaveLength(24);
  });

  it('uses a valid custom grid over the preset', () => {
    render(<PixelImage src='/a.png' grid='8x8' customGrid={{ rows: 2, cols: 3 }} />);
    expect(screen.getAllByRole('img')).toHaveLength(6);
  });

  it('falls back to the preset when the custom grid is out of range', () => {
    render(<PixelImage src='/a.png' grid='6x4' customGrid={{ rows: 0, cols: 99 }} />);
    expect(screen.getAllByRole('img')).toHaveLength(24);
  });

  it('starts greyscale and reveals colour after the delay', () => {
    render(<PixelImage src='/a.png' colorRevealDelay={500} customGrid={{ rows: 1, cols: 1 }} />);
    const img = screen.getByRole('img');
    expect(img).toHaveClass('grayscale');
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(img).toHaveClass('grayscale-0');
  });

  it('labels every piece for assistive technology', () => {
    render(<PixelImage src='/a.png' customGrid={{ rows: 1, cols: 2 }} />);
    expect(screen.getByAltText('Pixel image piece 2')).toBeInTheDocument();
  });
});
