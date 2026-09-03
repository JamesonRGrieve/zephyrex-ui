// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Carousel, CarouselContent, CarouselIndicator, CarouselItem, CarouselNavigation } from './carousel';

function Basic() {
  return (
    <Carousel>
      <CarouselContent>
        <CarouselItem>Slide 1</CarouselItem>
        <CarouselItem>Slide 2</CarouselItem>
        <CarouselItem>Slide 3</CarouselItem>
      </CarouselContent>
      <CarouselNavigation alwaysShow />
      <CarouselIndicator />
    </Carousel>
  );
}

describe('Motion Primitives/Carousel (vendored, unmodified)', () => {
  it('renders all items', () => {
    render(<Basic />);
    expect(screen.getByText('Slide 1')).toBeInTheDocument();
    expect(screen.getByText('Slide 2')).toBeInTheDocument();
    expect(screen.getByText('Slide 3')).toBeInTheDocument();
  });

  it('renders one indicator per item', () => {
    render(<Basic />);
    expect(screen.getByRole('button', { name: 'Go to slide 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Go to slide 3' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Go to slide 4' })).not.toBeInTheDocument();
  });

  it('disables the previous control at the first slide and enables it after advancing', () => {
    render(<Basic />);
    const prev = screen.getByRole('button', { name: 'Previous slide' });
    const next = screen.getByRole('button', { name: 'Next slide' });
    expect(prev).toBeDisabled();
    fireEvent.click(next);
    expect(prev).not.toBeDisabled();
  });

  it('disables the next control once the last indicator is selected', () => {
    render(<Basic />);
    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 3' }));
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeDisabled();
  });
});
