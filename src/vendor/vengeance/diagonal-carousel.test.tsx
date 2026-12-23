// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DiagonalCarousel } from './diagonal-carousel';

const items = [
  { src: '/a.jpg', title: 'Alps' },
  { src: '/b.jpg', title: 'Bay', alt: 'A quiet bay' },
  { src: '/c.jpg', title: 'Canyon' },
];

const current = () => screen.getAllByRole('button', { current: true }).map((b) => b.getAttribute('aria-label'));

describe('Vengeance UI/DiagonalCarousel (vendored, unmodified)', () => {
  it('is a focusable, labelled carousel region with a slide button and a dot per item', () => {
    render(<DiagonalCarousel items={items} className='h-96' />);
    const region = screen.getByRole('region', { name: 'Diagonal image carousel' });
    expect(region).toHaveAttribute('aria-roledescription', 'carousel');
    expect(region).toHaveAttribute('tabindex', '0');
    expect(region).toHaveClass('h-96');
    expect(screen.getByRole('img', { name: 'A quiet bay' })).toHaveAttribute('src', '/b.jpg');
    expect(current()).toEqual(['Show Alps', 'Show slide 1: Alps']);
    expect(screen.getByRole('button', { name: 'Show previous slide' })).toBeDisabled();
  });

  it('moves with the arrows, the slides, the dots and the arrow keys, clamped at the ends', () => {
    const onActiveIndexChange = vi.fn();
    render(<DiagonalCarousel items={items} onActiveIndexChange={onActiveIndexChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show next slide' }));
    expect(current()).toEqual(['Show Bay', 'Show slide 2: Bay']);
    fireEvent.click(screen.getByRole('button', { name: 'Show slide 3: Canyon' }));
    expect(screen.getByRole('button', { name: 'Show next slide' })).toBeDisabled();
    const region = screen.getByRole('region');
    fireEvent.keyDown(region, { key: 'ArrowRight' });
    expect(current()[0]).toBe('Show Canyon');
    fireEvent.keyDown(region, { key: 'ArrowLeft' });
    fireEvent.click(screen.getByRole('button', { name: 'Show Alps' }));
    expect(onActiveIndexChange.mock.calls.map(([i]) => i)).toEqual([1, 2, 2, 1, 0]);
  });

  it('wraps around when looping', () => {
    render(<DiagonalCarousel items={items} loop />);
    expect(screen.getByRole('button', { name: 'Show previous slide' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Show previous slide' }));
    expect(current()[0]).toBe('Show Canyon');
    fireEvent.keyDown(screen.getByRole('region'), { key: 'ArrowRight' });
    expect(current()[0]).toBe('Show Alps');
  });

  it('follows a controlled index and only reports requests', () => {
    const onActiveIndexChange = vi.fn();
    const { rerender } = render(<DiagonalCarousel items={items} activeIndex={1} onActiveIndexChange={onActiveIndexChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show next slide' }));
    expect(onActiveIndexChange).toHaveBeenCalledWith(2);
    expect(current()[0]).toBe('Show Bay');
    rerender(<DiagonalCarousel items={items} activeIndex={2} onActiveIndexChange={onActiveIndexChange} />);
    expect(current()[0]).toBe('Show Canyon');
  });

  it('lets a caller onKeyDown cancel the arrow handling, and can hide the controls', () => {
    const { rerender } = render(<DiagonalCarousel items={items} onKeyDown={(e) => e.preventDefault()} />);
    fireEvent.keyDown(screen.getByRole('region'), { key: 'ArrowRight' });
    expect(current()[0]).toBe('Show Alps');
    rerender(<DiagonalCarousel items={items} showControls={false} />);
    expect(screen.queryByRole('button', { name: 'Show next slide' })).not.toBeInTheDocument();
    rerender(<DiagonalCarousel items={items} showDots={false} />);
    expect(screen.queryByRole('button', { name: /Show slide/ })).not.toBeInTheDocument();
  });

  it('renders nothing without items', () => {
    const { container } = render(<DiagonalCarousel items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
