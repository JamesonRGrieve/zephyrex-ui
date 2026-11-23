// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { HoveredLink, Menu, MenuItem, ProductItem } from './navbar-menu';

describe('Aceternity/NavbarMenu (vendored, unmodified)', () => {
  it('opens a menu item on hover and shows its links', () => {
    const Harness = () => {
      const [active, setActive] = React.useState<string | null>(null);
      return (
        <Menu setActive={setActive}>
          <MenuItem setActive={setActive} active={active} item='Services'>
            <HoveredLink href='/web'>Web</HoveredLink>
          </MenuItem>
        </Menu>
      );
    };
    render(<Harness />);
    expect(screen.queryByRole('link', { name: 'Web' })).toBeNull();
    fireEvent.mouseEnter(screen.getByText('Services'));
    expect(screen.getByRole('link', { name: 'Web' })).toHaveAttribute('href', '/web');
  });

  it('renders a product item with its image and description', () => {
    render(<ProductItem title='Algochurn' description='Prep for tech interviews' href='/a' src='/a.png' />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/a');
    expect(screen.getByText('Prep for tech interviews')).toBeInTheDocument();
  });
});
