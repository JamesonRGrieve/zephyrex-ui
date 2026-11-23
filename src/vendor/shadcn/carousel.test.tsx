// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './carousel';

describe('shadcn/Carousel (vendored, unmodified)', () => {
  it('renders a labelled carousel region of slides', () => {
    render(
      <Carousel>
        <CarouselContent>
          <CarouselItem>one</CarouselItem>
          <CarouselItem>two</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>,
    );
    expect(screen.getByRole('region')).toHaveAttribute('aria-roledescription', 'carousel');
    expect(screen.getAllByRole('group')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeInTheDocument();
  });

  it('disables previous on the first slide', () => {
    render(
      <Carousel>
        <CarouselContent>
          <CarouselItem>one</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
      </Carousel>,
    );
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled();
  });
});
