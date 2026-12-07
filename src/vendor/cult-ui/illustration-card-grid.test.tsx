// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS, IllustrationCardGrid } from './illustration-card-grid';

const items = () => [...document.querySelectorAll('[data-slot="illustration-card-grid-item"]')];

describe('Cult UI/IllustrationCardGrid (vendored, unmodified)', () => {
  it('renders the three default gateway cards in three columns', () => {
    render(<IllustrationCardGrid aria-label='Features' />);
    const grid = screen.getByRole('region', { name: 'Features' });
    expect(grid).toHaveClass('lg:grid-cols-3');
    expect(items()).toHaveLength(DEFAULT_ILLUSTRATION_CARD_GRID_ITEMS.length);
    expect(screen.getByRole('heading', { name: 'One API key, hundreds of models' })).toBeInTheDocument();
    expect(document.querySelector('[data-slot="gateway-endpoint"]')).not.toBeNull();
    expect(document.querySelector('[data-slot="gateway-overhead"]')).not.toBeNull();
    expect(document.querySelector('[data-slot="gateway-routing"]')).not.toBeNull();
    expect(items()[0]).toHaveClass('lg:border-r');
    expect(items()[2]).not.toHaveClass('lg:border-r');
  });

  it('switches to two columns and applies grid- and item-level classes', () => {
    render(
      <IllustrationCardGrid
        cardClassName='card'
        titleClassName='title'
        items={[
          { title: 'A', description: 'a', illustration: <span>ia</span>, className: 'first', titleClassName: 'own' },
          { title: 'B', description: 'b', illustration: <span>ib</span> },
        ]}
      />,
    );
    expect(document.querySelector('[data-slot="illustration-card-grid"]')).toHaveClass('lg:grid-cols-2');
    expect(items()[0]).toHaveClass('card', 'first');
    expect(screen.getByRole('heading', { name: 'A' })).toHaveClass('title', 'own');
    expect(screen.getByText('ib')).toBeInTheDocument();
  });
});
