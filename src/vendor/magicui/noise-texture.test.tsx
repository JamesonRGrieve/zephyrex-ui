// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NoiseTexture } from './noise-texture';

describe('Magic UI/NoiseTexture (vendored, unmodified)', () => {
  it('renders a non-interactive svg overlay', () => {
    const { container } = render(<NoiseTexture />);
    expect(container.querySelector('svg')).toHaveClass('pointer-events-none', 'absolute');
  });

  it('points the rect at its own filter id', () => {
    const { container } = render(<NoiseTexture />);
    const id = container.querySelector('filter')?.getAttribute('id');
    expect(id).toBeTruthy();
    expect(container.querySelector('rect')?.getAttribute('filter')).toBe(`url(#${id})`);
  });

  it('feeds frequency and octaves into feTurbulence', () => {
    const { container } = render(<NoiseTexture frequency={0.9} octaves={3} />);
    const turbulence = container.querySelector('feTurbulence');
    expect(turbulence?.getAttribute('baseFrequency')).toBe('0.9');
    expect(turbulence?.getAttribute('numOctaves')).toBe('3');
  });

  it('applies the slope to every channel and the opacity to the rect', () => {
    const { container } = render(<NoiseTexture slope={0.3} noiseOpacity={0.2} />);
    for (const tag of ['feFuncR', 'feFuncG', 'feFuncB']) {
      expect(container.querySelector(tag)?.getAttribute('slope')).toBe('0.3');
    }
    expect(container.querySelector('rect')?.getAttribute('opacity')).toBe('0.2');
  });
});
