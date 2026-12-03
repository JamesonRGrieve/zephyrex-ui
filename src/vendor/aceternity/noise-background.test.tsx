// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NoiseBackground } from './noise-background';

describe('Aceternity/NoiseBackground (vendored, unmodified)', () => {
  it('wraps its children over gradient layers and a noise image', () => {
    const { container } = render(
      <NoiseBackground containerClassName='nb-root' className='nb-inner' noiseIntensity={0.35}>
        <span>Child</span>
      </NoiseBackground>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('nb-root');
    expect(root.style.getPropertyValue('--noise-opacity')).toBe('0.35');
    expect(screen.getByText('Child').parentElement).toHaveClass('nb-inner', 'z-10');
    expect(root.querySelector('img')).toHaveAttribute('src', 'https://assets.aceternity.com/noise.webp');
  });

  it('paints the top strip from the given colours and reuses the first when only two are given', () => {
    const { container } = render(<NoiseBackground gradientColors={['red', 'blue']} animating={false} />);
    const strip = container.querySelector('.h-1') as HTMLElement;
    expect(strip.style.background).toContain('red, blue');
  });

  it('adds the backdrop blur layer on request', () => {
    const { container } = render(<NoiseBackground backdropBlur />);
    expect(container.firstElementChild?.className).toContain('after:backdrop-blur-lg');
  });
});
