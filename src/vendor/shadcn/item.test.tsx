// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from './item';

describe('shadcn/Item (vendored, unmodified)', () => {
  it('renders a list of items with their slots', () => {
    const { container } = render(
      <ItemGroup>
        <Item>
          <ItemContent>
            <ItemTitle>Title</ItemTitle>
            <ItemDescription>Desc</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button type='button'>Go</button>
          </ItemActions>
        </Item>
      </ItemGroup>,
    );
    expect(screen.getByRole('list')).toHaveAttribute('data-slot', 'item-group');
    expect(container.querySelector('[data-slot="item"]')).not.toBeNull();
    expect(screen.getByText('Title')).toHaveAttribute('data-slot', 'item-title');
  });

  it('renders as its child element with asChild', () => {
    render(
      <Item asChild>
        <a href='/x'>link item</a>
      </Item>,
    );
    expect(screen.getByRole('link', { name: 'link item' })).toHaveAttribute('data-slot', 'item');
  });
});
