// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TestimonialsCard2 } from './testinomial-card2';

const items = [
  { title: 'Ada', company: 'Engines Ltd', description: 'Fast and tidy.', image: '/ada.png', href: 'https://x.com/ada' },
  { title: 'Bo', description: 'Works well.', image: '/bo.png' },
];

describe('Vengeance UI/TestimonialsCard2 (vendored, unmodified)', () => {
  it('renders a card per testimonial with quote, avatar, name and company', () => {
    render(<TestimonialsCard2 items={items} />);
    expect(screen.getByText('Fast and tidy.')).toBeInTheDocument();
    expect(screen.getByText('Works well.')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Ada' })).toHaveAttribute('src', '/ada.png');
    expect(screen.getByRole('img', { name: 'Bo' })).toHaveAttribute('draggable', 'false');
    expect(screen.getAllByRole('heading').map((h) => h.textContent)).toEqual(['Ada', 'Bo']);
    expect(screen.getByText('Engines Ltd')).toBeInTheDocument();
  });

  it('adds an X link only for testimonials with an href, without bubbling its click', () => {
    // React stops the native event at its root, so it never reaches the body.
    const onCardClick = vi.fn();
    document.body.addEventListener('click', onCardClick);
    // happy-dom follows a clicked link (here: opens x.com in a new page), so cancel the navigation first
    const noNavigate = (event: Event) => event.preventDefault();
    document.addEventListener('click', noNavigate, true);
    render(<TestimonialsCard2 items={items} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', 'https://x.com/ada');
    expect(links[0]).toHaveAttribute('target', '_blank');
    expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer');
    fireEvent.click(links[0] as HTMLElement);
    expect(onCardClick).not.toHaveBeenCalled();
    document.body.removeEventListener('click', onCardClick);
    document.removeEventListener('click', noNavigate, true);
  });

  it('renders an empty row for no testimonials, with the caller class', () => {
    const { container } = render(<TestimonialsCard2 items={[]} className='gap-8' />);
    expect(container.firstElementChild).toHaveClass('flex', 'gap-8');
    expect(container.firstElementChild?.children).toHaveLength(0);
  });
});
