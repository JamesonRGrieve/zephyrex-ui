// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SpotlightNavbar } from './spotlight-navbar';

const items = [
  { label: 'Home', href: '#home' },
  { label: 'Docs', href: '#docs' },
  { label: 'Blog', href: '#blog' },
];

describe('Vengeance UI/SpotlightNavbar (vendored, unmodified)', () => {
  // The upstream <style jsx> block is Next's styled-jsx; plain React warns about its `jsx` attribute.
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders a navigation of links with the first one active', () => {
    render(<SpotlightNavbar items={items} className='pt-0' />);
    const nav = screen.getByRole('navigation');
    expect(nav.parentElement).toHaveClass('pt-0');
    const links = screen.getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['#home', '#docs', '#blog']);
    expect(links[0]).toHaveClass('text-black');
    expect(links[1]).toHaveClass('text-neutral-500');
  });

  it('activates a clicked link instead of navigating, and reports it', () => {
    const onItemClick = vi.fn();
    render(<SpotlightNavbar items={items} onItemClick={onItemClick} />);
    const docs = screen.getByRole('link', { name: 'Docs' });
    // fireEvent returns false when the default action was prevented
    expect(fireEvent.click(docs)).toBe(false);
    expect(onItemClick).toHaveBeenCalledWith(items[1], 1);
    expect(docs).toHaveClass('text-black');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass('text-neutral-500');
  });

  it('honours defaultActiveIndex and falls back to five sample links', () => {
    render(<SpotlightNavbar defaultActiveIndex={2} />);
    const links = screen.getAllByRole('link');
    expect(links.map((l) => l.textContent)).toEqual(['Home', 'About', 'Events', 'Sponsors', 'Pricing']);
    expect(links[2]).toHaveClass('text-black');
  });

  it('moves the spotlight with the pointer and shows it only while hovered', () => {
    render(<SpotlightNavbar items={items} />);
    const nav = screen.getByRole('navigation');
    const spotlight = nav.querySelector<HTMLElement>(':scope > div.h-full') as HTMLElement;
    expect(spotlight.style.opacity).toBe('0');
    fireEvent.mouseMove(nav, { clientX: 64 });
    expect(nav.style.getPropertyValue('--spotlight-x')).toBe('64px');
    expect(spotlight.style.opacity).toBe('1');
    fireEvent.mouseLeave(nav);
    expect(spotlight.style.opacity).toBe('0');
  });
});
