// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import InteractiveBook from './interactive-book';

const pages = [
  { pageNumber: 1, title: 'Chapter One', content: <p>It was a quiet morning.</p>, backContent: <p>Notes on one.</p> },
  { pageNumber: 2, title: 'Chapter Two', content: <p>The storm arrived.</p> },
];

// Each leaf is a rotating div; a turned leaf sits at rotateY(-180deg).
const leaves = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('.origin-left.border-neutral-100')];
const turned = (leaf: HTMLElement | undefined) => (leaf?.style.transform ?? '').includes('rotateY(-180deg)');
// Upstream's close button is icon-only, without an accessible name.
const closeButton = () => screen.getAllByRole('button').find((b) => !b.textContent?.includes('Read Again'));

const openBook = () => fireEvent.click(screen.getByText('Click to Open'));

describe('Vengeance UI/InteractiveBook (vendored, unmodified)', () => {
  it('shows a closed cover with title, author and an open hint', () => {
    const { container } = render(<InteractiveBook coverImage='/cover.jpg' bookTitle='Tides' bookAuthor='M. Reyes' pages={pages} className='mx-auto' />);
    expect(screen.getByRole('heading', { level: 1, name: 'Tides' })).toBeInTheDocument();
    expect(screen.getByText('M. Reyes')).toBeInTheDocument();
    expect(screen.getByText('Click to Open')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('mx-auto');
    expect(container.querySelector<HTMLElement>('[style*="cover.jpg"]')).toBeInTheDocument();
    expect(closeButton()).toBeUndefined();
  });

  it('numbers each leaf front and back and falls back to a large page number', () => {
    render(<InteractiveBook coverImage='/c.jpg' pages={pages} />);
    expect(screen.getByRole('heading', { name: 'Chapter One' })).toBeInTheDocument();
    expect(screen.getByText('Notes on one.')).toBeInTheDocument();
    // leaf 2: front page 3, back page 4 (shown twice: the corner number and the watermark)
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getAllByText('4')).toHaveLength(2);
  });

  it('opens, turns leaves with the arrow keys and closes with Escape', async () => {
    const { container } = render(<InteractiveBook coverImage='/c.jpg' pages={pages} />);
    openBook();
    expect(screen.queryByText('Click to Open')).not.toBeInTheDocument();
    expect(closeButton()).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await waitFor(() => expect(turned(leaves(container)[0])).toBe(true));
    expect(turned(leaves(container)[1])).toBe(false);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowRight' }); // already on the last leaf
    await waitFor(() => expect(turned(leaves(container)[1])).toBe(true));
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    await waitFor(() => expect(turned(leaves(container)[1])).toBe(false));

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(await screen.findByText('Click to Open')).toBeInTheDocument();
    await waitFor(() => expect(leaves(container).some(turned)).toBe(false));
  });

  it('turns leaves by clicking them, and Read Again goes back to the start', async () => {
    const { container } = render(<InteractiveBook coverImage='/c.jpg' pages={pages} />);
    openBook();
    fireEvent.click(screen.getByText('It was a quiet morning.'));
    fireEvent.click(screen.getByText('The storm arrived.'));
    await waitFor(() => expect(leaves(container).every(turned)).toBe(true));
    fireEvent.click(screen.getByRole('button', { name: /Read Again/ }));
    await waitFor(() => expect(leaves(container).some(turned)).toBe(false));
    fireEvent.click(closeButton() as HTMLElement);
    expect(await screen.findByText('Click to Open')).toBeInTheDocument();
  });
});
