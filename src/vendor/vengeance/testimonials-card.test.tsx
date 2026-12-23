// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TestimonialsCard } from './testimonials-card';

const items = [
  { id: 1, title: 'Ada', description: 'Fast and tidy.', image: '/ada.png' },
  { id: 2, title: 'Bo', description: 'Works well.', image: '/bo.png' },
  { id: 3, title: 'Cy', description: 'No surprises.', image: '/cy.png' },
];

describe('Vengeance UI/TestimonialsCard (vendored, unmodified)', () => {
  it('stacks every photo and shows the first testimonial with a counter', () => {
    render(<TestimonialsCard items={items} className='bg-muted' />);
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual(['Ada', 'Bo', 'Cy']);
    expect(screen.getByRole('heading', { name: 'Ada' })).toBeInTheDocument();
    expect(screen.getByText('Fast and tidy.')).toBeInTheDocument();
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous card' })).toBeDisabled();
  });

  it('steps forward and back, stopping at both ends', async () => {
    render(<TestimonialsCard items={items} />);
    const next = screen.getByRole('button', { name: 'Next card' });
    fireEvent.click(next);
    expect(await screen.findByRole('heading', { name: 'Bo' })).toBeInTheDocument();
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
    fireEvent.click(next);
    expect(await screen.findByRole('heading', { name: 'Cy' })).toBeInTheDocument();
    expect(next).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Previous card' }));
    expect(await screen.findByRole('heading', { name: 'Bo' })).toBeInTheDocument();
  });

  it('auto-plays and wraps around', () => {
    vi.useFakeTimers();
    try {
      render(<TestimonialsCard items={items.slice(0, 2)} autoPlay autoPlayInterval={1000} />);
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.getByText('2 / 2')).toBeInTheDocument();
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.getByText('1 / 2')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('can hide the counter and arrows, hides arrows for one item, and renders nothing for none', () => {
    const { container, rerender } = render(<TestimonialsCard items={items} showCounter={false} showNavigation={false} />);
    expect(screen.queryByText('1 / 3')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    rerender(<TestimonialsCard items={items.slice(0, 1)} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    rerender(<TestimonialsCard items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
