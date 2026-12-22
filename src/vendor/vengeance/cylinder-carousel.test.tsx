// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { CylinderCarousel } from './cylinder-carousel';

const images = [{ src: '/a.jpg', alt: 'A' }, { src: '/b.jpg' }, { src: '/c.jpg', alt: 'C' }];

describe('Vengeance UI/CylinderCarousel (vendored, unmodified)', () => {
  it('places one card per image around the cylinder, with alt fallbacks', () => {
    render(<CylinderCarousel images={images} />);
    const cards = screen.getAllByRole('img');
    expect(cards.map((c) => c.getAttribute('alt'))).toEqual(['A', 'Carousel image 1', 'C']);
    expect(cards.map((c) => c.style.getPropertyValue('--i'))).toEqual(['0', '1', '2']);
  });

  it('drives the ring from its props through CSS variables', () => {
    const { container } = render(<CylinderCarousel images={images} cardWidth={180} animationDuration={10} />);
    const ring = container.querySelector<HTMLElement>('[style*="--n"]');
    expect(ring?.style.getPropertyValue('--n')).toBe('3');
    expect(ring?.style.getPropertyValue('--w')).toBe('180px');
    expect(ring?.style.getPropertyValue('--anim-dur')).toBe('10s');
    expect(container.querySelector('style')?.textContent).toContain('@keyframes ry');
  });

  it('forwards its ref, classes and div props to the outer frame', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <CylinderCarousel ref={ref} images={images} className='outer' containerClassName='ring' cardClassName='card' aria-label='Gallery' />,
    );
    const frame = screen.getByLabelText('Gallery');
    expect(ref.current).toBe(frame);
    expect(frame).toHaveClass('outer');
    expect(frame.firstElementChild).toHaveClass('ring');
    expect(screen.getAllByRole('img').every((c) => c.classList.contains('card'))).toBe(true);
  });
});
