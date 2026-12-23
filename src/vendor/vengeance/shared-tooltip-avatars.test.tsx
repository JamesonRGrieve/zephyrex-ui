// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SharedTooltipAvatars } from './shared-tooltip-avatars';

const items = [
  { id: 'a', name: 'Ada Park', image: '/ada.png' },
  { id: 'b', name: 'Bo Lind', image: '/bo.png' },
];

describe('Vengeance UI/SharedTooltipAvatars (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('stacks one focusable avatar per item', () => {
    render(<SharedTooltipAvatars items={items} data-testid='stack' />);
    const avatars = screen.getAllByRole('listitem');
    expect(avatars).toHaveLength(2);
    expect(avatars[0]).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img', { name: 'Bo Lind' })).toHaveAttribute('src', '/bo.png');
    expect(screen.getByTestId('stack')).toHaveClass('flex');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('shows one shared tooltip naming the hovered or focused avatar', () => {
    render(<SharedTooltipAvatars items={items} />);
    const [ada, bo] = screen.getAllByRole('listitem') as [HTMLElement, HTMLElement];
    fireEvent.mouseEnter(ada);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Ada Park');
    fireEvent.focus(bo);
    // the label swaps with an exit-then-enter transition
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getAllByRole('tooltip')).toHaveLength(1);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Bo Lind');
  });

  it('hides the tooltip 150ms after the pointer leaves, unless it re-enters', () => {
    render(<SharedTooltipAvatars items={items} />);
    const [ada, bo] = screen.getAllByRole('listitem') as [HTMLElement, HTMLElement];
    fireEvent.mouseEnter(ada);
    fireEvent.mouseLeave(ada);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    fireEvent.mouseEnter(bo);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    fireEvent.blur(bo);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
