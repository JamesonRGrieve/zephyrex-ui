// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DistortedGlass } from './distorted-glass';

describe('Cult UI/DistortedGlass (vendored, unmodified)', () => {
  // Upstream uses Next's styled-jsx `<style jsx>`; plain React warns about the
  // non-boolean `jsx` attribute but still renders the stylesheet.
  beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => undefined));
  afterEach(() => vi.restoreAllMocks());

  it('renders the glass panel with its noise displacement filter', () => {
    const { container } = render(<DistortedGlass className='custom' />);
    expect(screen.getByTitle('Distorted Glass')).toBeInTheDocument();
    expect(container.querySelector('filter#fractal-noise-glass feDisplacementMap')).toHaveAttribute('scale', '30');
    expect(container.querySelector('.glass-effect')).not.toBeNull();
    expect(container.firstElementChild).toHaveClass('custom', 'xl:block');
  });

  it('ships the glass-effect stylesheet pointing at the filter', () => {
    const { container } = render(<DistortedGlass />);
    expect(container.querySelector('style')?.textContent).toContain('url(#fractal-noise-glass)');
  });
});
