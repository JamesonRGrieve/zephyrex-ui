// SPDX-License-Identifier: AGPL-3.0-or-later
// The 3D shelf itself needs WebGL, which happy-dom lacks, so these tests cover the DOM
// chrome around it and the no-WebGL fallback. The scene is validated in Storybook.
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type BookCfg, BooksShowcase } from './books-showcase';

const book = (n: number): BookCfg => ({
  id: `b${n}`,
  title: `Book ${n}`,
  author: 'A. Writer',
  year: '2024',
  stars: 4,
  desc: 'A story.',
});
const BOOKS_3 = [1, 2, 3].map(book);
const BOOKS_5 = [1, 2, 3, 4, 5].map(book);
const NO_WEBGL = 'This experience needs WebGL, which your browser blocked or does not support.';

describe('Vengeance UI/BooksShowcase (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });
  afterEach(() => vi.restoreAllMocks());

  it('is a focusable region named after its hero title, starting in hero mode', () => {
    render(<BooksShowcase books={BOOKS_3} heroTitle='Library' navTitle='Staff picks' className='extra' />);
    const region = screen.getByRole('region', { name: 'Library book showcase' });
    expect(region).toHaveAttribute('tabindex', '0');
    expect(region).toHaveAttribute('data-state', 'hero');
    expect(region).toHaveClass('extra');
    expect(screen.getByText('Library')).toBeInTheDocument();
    expect(screen.getByText('Staff picks')).toBeInTheDocument();
  });

  it('asks for books when given none', () => {
    render(<BooksShowcase books={[]} />);
    expect(screen.getByText('Add at least one book to display the showcase.')).toBeInTheDocument();
    expect(screen.queryByText(NO_WEBGL)).toBeNull();
  });

  it('explains itself when WebGL is unavailable, and cleans that up on unmount', () => {
    const { unmount } = render(<BooksShowcase books={BOOKS_3} />);
    expect(screen.getByText(NO_WEBGL)).toBeInTheDocument();
    unmount();
    expect(screen.queryByText(NO_WEBGL)).toBeNull();
  });

  it('shows carousel arrows only for more than three books, unless turned off', () => {
    const { rerender } = render(<BooksShowcase books={BOOKS_3} />);
    expect(screen.queryByRole('button', { name: 'Next books' })).toBeNull();
    rerender(<BooksShowcase books={BOOKS_5} />);
    expect(screen.getByRole('button', { name: 'Previous books' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next books' })).toBeInTheDocument();
    rerender(<BooksShowcase books={BOOKS_5} showCarousel={false} />);
    expect(screen.queryByRole('button', { name: 'Next books' })).toBeNull();
  });

  it('can drop the nav and the detail panel', () => {
    const { container } = render(<BooksShowcase books={BOOKS_3} showNav={false} showDetailPanel={false} />);
    expect(container.querySelector('nav')).toBeNull();
    expect(container.querySelector('[aria-live="polite"]')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Buy Now' })).toBeNull();
  });

  it('keeps the detail panel and close button hidden until a book opens', () => {
    const { container } = render(<BooksShowcase books={BOOKS_3} />);
    expect(container.querySelector('[aria-live="polite"]')).toHaveClass('invisible');
    expect(screen.getByRole('button', { name: 'Close detail view' })).toHaveClass('pointer-events-none', 'opacity-0');
  });

  it('maps theme colours onto its CSS variables, with a shared background fallback', () => {
    const region = () => screen.getByRole('region');
    const { rerender } = render(<BooksShowcase books={BOOKS_3} />);
    expect(region().style.getPropertyValue('--bs-navy')).toBe('#141a32');
    expect(region().style.getPropertyValue('--bs-bg-dark')).toBe('#18181b');
    rerender(<BooksShowcase books={BOOKS_3} themeColors={{ navy: '#000011', bg: '#123123', bgLight: '#ffffff' }} />);
    expect(region().style.getPropertyValue('--bs-navy')).toBe('#000011');
    expect(region().style.getPropertyValue('--bs-bg-light')).toBe('#ffffff');
    expect(region().style.getPropertyValue('--bs-bg-dark')).toBe('#123123');
  });
});
