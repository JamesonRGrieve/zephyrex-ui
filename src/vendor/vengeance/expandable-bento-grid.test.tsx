// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import ExpandableBentoGrid from './expandable-bento-grid';

const items = [
  { id: 1, title: 'Search', subtitle: 'Find anything', description: 'Full-text search.', content: <p>Search details.</p>, icon: <span>S</span> },
  { id: 2, title: 'Sync', subtitle: 'Everywhere', description: 'Offline sync.', content: <p>Sync details.</p> },
];

// The expanded card repeats the title, so a second heading appears while it is open.
const isOpen = (title: string) => screen.getAllByRole('heading', { name: title }).length === 2;

describe('Vengeance UI/ExpandableBentoGrid (vendored, unmodified)', () => {
  afterEach(() => {
    document.body.style.overflow = '';
  });

  it('lists each item as a card with its icon, title and subtitle', () => {
    render(<ExpandableBentoGrid items={items} />);
    expect(screen.getAllByRole('heading').map((h) => h.textContent)).toEqual(['Search', 'Sync']);
    expect(screen.getByText('Find anything')).toBeInTheDocument();
    expect(screen.getByText('S')).toBeInTheDocument();
    expect(screen.queryByText('Search details.')).not.toBeInTheDocument();
    // upstream resets the page scroll lock on mount
    expect(document.body.style.overflow).toBe('auto');
  });

  it('expands a clicked card with its description and content, locking page scroll', () => {
    render(<ExpandableBentoGrid items={items} />);
    fireEvent.click(screen.getByText('Find anything'));
    expect(isOpen('Search')).toBe(true);
    expect(screen.getByText('Full-text search.')).toBeInTheDocument();
    expect(screen.getByText('Search details.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Visit' })).toHaveAttribute('href', '#');
    expect(document.body.style.overflow).toBe('hidden');
  });

  // The expanded card's exit uses shared layout animations that never finish in happy-dom, so
  // closing is checked through the page scroll lock the component releases when it closes.
  it('closes on Escape', () => {
    render(<ExpandableBentoGrid items={items} />);
    fireEvent.click(screen.getByText('Everywhere'));
    expect(screen.getByText('Sync details.')).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(document.body.style.overflow).toBe('auto');
  });

  it('closes on a click outside the expanded card but not inside it', () => {
    render(<ExpandableBentoGrid items={items} />);
    fireEvent.click(screen.getByText('Find anything'));
    fireEvent.mouseDown(screen.getByText('Search details.'));
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.mouseDown(document.body);
    expect(document.body.style.overflow).toBe('auto');
  });
});
