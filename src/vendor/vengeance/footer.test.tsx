// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from './footer';

describe('Vengeance UI/Footer (vendored, unmodified)', () => {
  it('renders as the page footer with the tagline and wordmark', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Build landing pagesthat feel aliveand effortless');
    expect(screen.getByRole('heading', { level: 1, name: 'Vengeance UI' })).toHaveClass('wordmark-gradient');
  });

  it('groups twelve links under three column headings', () => {
    render(<Footer />);
    const columns = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(columns).toEqual(['Product', 'Resources', 'Community']);
    const product = screen.getByRole('heading', { name: 'Product' }).parentElement as HTMLElement;
    expect(within(product).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Components',
      'Animations',
      'Templates',
      'Showcase',
    ]);
    expect(screen.getAllByRole('link')).toHaveLength(12);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', '#');
  });

  it('keeps the five nested lighting layers its stylesheet targets', () => {
    const { container } = render(<Footer />);
    expect(container.querySelectorAll('#lightings .lighting-section')).toHaveLength(5);
  });
});
