// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ResilientImage } from './resilient-image';

describe('Watermelon UI/ResilientImage (vendored, unmodified)', () => {
  it('renders an img with the given src and alt', () => {
    render(<ResilientImage src='https://example.com/a.png' alt='alpha' />);
    const img = screen.getByAltText('alpha') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe('https://example.com/a.png');
  });

  it('renders the fallback when there is no src', () => {
    render(<ResilientImage src='' alt='none' fallback={<span>no image</span>} />);
    expect(screen.getByText('no image')).toBeInTheDocument();
    expect(screen.queryByAltText('none')).toBeNull();
  });

  it('retries an http src once by appending a cache-busting param', () => {
    render(<ResilientImage src='https://example.com/b.png' alt='beta' />);
    const img = screen.getByAltText('beta');
    fireEvent.error(img);
    expect(img.getAttribute('src')).toContain('_img_retry=');
  });

  it('shows the fallback after the retry is exhausted', () => {
    render(<ResilientImage src='https://example.com/c.png' alt='gamma' fallback={<span>broken</span>} />);
    const img = screen.getByAltText('gamma');
    fireEvent.error(img); // retry
    fireEvent.error(img); // give up -> fallback
    expect(screen.getByText('broken')).toBeInTheDocument();
  });

  it('swaps to fallbackSrc before giving up', () => {
    render(<ResilientImage src='https://example.com/d.png' alt='delta' retryOnError={false} fallbackSrc='/local.png' />);
    const img = screen.getByAltText('delta');
    fireEvent.error(img);
    expect(img.getAttribute('src')).toBe('/local.png');
  });
});
