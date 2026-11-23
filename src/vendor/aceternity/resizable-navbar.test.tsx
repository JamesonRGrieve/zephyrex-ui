// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MobileNav, NavBody, NavItems, Navbar } from './resizable-navbar';

describe('Aceternity/ResizableNavbar (vendored, unmodified)', () => {
  it('renders its nav items as links', () => {
    render(
      <Navbar>
        <NavBody>
          <NavItems items={[{ name: 'Features', link: '/f' }, { name: 'Pricing', link: '/p' }]} />
        </NavBody>
      </Navbar>,
    );
    expect(screen.getByRole('link', { name: 'Features' })).toHaveAttribute('href', '/f');
    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '/p');
  });

  it('runs onItemClick for a nav item', async () => {
    const onItemClick = vi.fn();
    render(<NavItems items={[{ name: 'Docs', link: '#' }]} onItemClick={onItemClick} />);
    await userEvent.click(screen.getByRole('link', { name: 'Docs' }));
    expect(onItemClick).toHaveBeenCalled();
  });
});
