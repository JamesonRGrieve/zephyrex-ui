// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FloatingNav } from './floating-navbar';


describe('Aceternity/FloatingNavbar (vendored, unmodified)', () => {
  it('renders a link per nav item', () => {
    render(<FloatingNav navItems={[{ name: 'Home', link: '/' }, { name: 'About', link: '/about' }]} />);
    expect(screen.getByRole('link', { name: /About/ })).toHaveAttribute('href', '/about');
  });
});
