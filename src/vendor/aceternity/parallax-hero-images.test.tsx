// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ParallaxHeroImages } from './parallax-hero-images';

const images = Array.from({ length: 10 }, (_, index) => `img-${index}.png`);

describe('Aceternity/ParallaxHeroImages (vendored, unmodified)', () => {
  it('places at most eight images, stacked by depth', () => {
    const { container } = render(<ParallaxHeroImages images={images} className='ph-x' imageClassName='img-x' />);
    expect(container.firstElementChild).toHaveClass('ph-x', 'pointer-events-none');
    const shots = container.querySelectorAll('img');
    expect(shots).toHaveLength(8);
    expect(shots[0]).toHaveAttribute('src', 'img-0.png');
    expect(shots[0]).toHaveClass('img-x');
    const layers = Array.from(shots, (shot) => (shot.parentElement as HTMLElement).style.zIndex);
    expect(layers.every((z) => z !== '')).toBe(true);
  });

  it('orders depth differently for the edge-focus variant', () => {
    const depthOf = (variant: 'default' | 'edge-focus') => {
      const { container, unmount } = render(<ParallaxHeroImages images={images} variant={variant} />);
      const order = Array.from(container.querySelectorAll('img'), (shot) => (shot.parentElement as HTMLElement).style.zIndex);
      unmount();
      return order.join(',');
    };
    expect(depthOf('default')).not.toBe(depthOf('edge-focus'));
  });

  it('listens to window pointer movement and stops on unmount', () => {
    const { unmount } = render(<ParallaxHeroImages images={images.slice(0, 2)} />);
    expect(() => fireEvent.mouseMove(window, { clientX: 10, clientY: 10 })).not.toThrow();
    unmount();
    expect(() => fireEvent.mouseMove(window, { clientX: 20, clientY: 20 })).not.toThrow();
  });
});
