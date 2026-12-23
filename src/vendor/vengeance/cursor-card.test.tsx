// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CursorCard } from './cursor-card';

describe('Vengeance UI/CursorCard (vendored, unmodified)', () => {
  it('renders an inline link, to # by default', () => {
    const { rerender } = render(
      <CursorCard image='/p.png' description='A preview'>
        Lisbon
      </CursorCard>,
    );
    expect(screen.getByRole('link', { name: 'Lisbon' })).toHaveAttribute('href', '#');
    rerender(
      <CursorCard image='/p.png' description='A preview' href='/lisbon' className='underline'>
        Lisbon
      </CursorCard>,
    );
    const link = screen.getByRole('link', { name: 'Lisbon' });
    expect(link).toHaveAttribute('href', '/lisbon');
    expect(link).toHaveClass('underline');
    expect(screen.queryByText('A preview')).not.toBeInTheDocument();
  });

  it('shows a preview card in a body portal while hovered', async () => {
    const { container } = render(
      <CursorCard image='/p.png' description='City of seven hills'>
        Lisbon
      </CursorCard>,
    );
    const link = screen.getByRole('link', { name: 'Lisbon' });
    fireEvent.mouseEnter(link);
    fireEvent.mouseMove(link, { clientX: 300, clientY: 100 });

    const description = screen.getByText('City of seven hills');
    const card = description.parentElement as HTMLElement;
    expect(container.contains(card)).toBe(false);
    expect(card.parentElement).toBe(document.body);
    expect(card).toHaveClass('fixed', 'pointer-events-none');
    expect(screen.getByRole('img', { name: 'hover preview' })).toHaveAttribute('src', '/p.png');

    fireEvent.mouseLeave(link);
    await waitFor(() => expect(screen.queryByText('City of seven hills')).not.toBeInTheDocument());
  });
});
