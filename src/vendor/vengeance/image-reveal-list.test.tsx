// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImageRevealList, type ImageRevealListItem } from './image-reveal-list';

const items: ImageRevealListItem[] = [
  { id: 'a', number: '01', title: 'Dune', subtitle: '1965', image: '/dune.jpg', href: '/books/dune' },
  { id: 'b', number: '02', title: 'Hyperion', image: '/hyperion.jpg' },
];

describe('Vengeance UI/ImageRevealList (vendored, unmodified)', () => {
  it('renders one link per item with its number, title and optional subtitle', () => {
    render(<ImageRevealList items={items} className='extra' />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveTextContent('01Dune1965');
    expect(links[1]).toHaveTextContent('02Hyperion');
    expect(screen.queryByText('1965')).toBeInTheDocument();
  });

  it('links to the item href, or # when none is given', () => {
    render(<ImageRevealList items={items} />);
    expect(screen.getByRole('link', { name: /Dune/ })).toHaveAttribute('href', '/books/dune');
    expect(screen.getByRole('link', { name: /Hyperion/ })).toHaveAttribute('href', '#');
  });

  it('keeps each preview image hidden until its row is hovered', () => {
    render(<ImageRevealList items={items} />);
    const img = screen.getByRole('img', { name: 'Dune' });
    expect(img).toHaveAttribute('src', '/dune.jpg');
    expect(img).toHaveClass('opacity-0', 'group-hover:opacity-100', 'pointer-events-none');
  });
});
