// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SharedTooltipAvatars } from './shared-tooltip-avatars';

const items = [
  { id: 'a', name: 'Ada Park', image: '/ada.png' },
  { id: 'b', name: 'Bo Lind', image: '/bo.png' },
];

describe('Vengeance UI/SharedTooltipAvatars (vendored, unmodified)', () => {
  it('stacks one focusable avatar per item', () => {
    render(<SharedTooltipAvatars items={items} data-testid='stack' />);
    const avatars = screen.getAllByRole('listitem');
    expect(avatars).toHaveLength(2);
    expect(avatars[0]).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img', { name: 'Bo Lind' })).toHaveAttribute('src', '/bo.png');
    expect(screen.getByTestId('stack')).toHaveClass('flex');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  // Real timers: under fake timers motion's frame loop never runs, so exits never finish.
  it('shows one shared tooltip naming the hovered or focused avatar', async () => {
    render(<SharedTooltipAvatars items={items} />);
    const [ada, bo] = screen.getAllByRole('listitem') as [HTMLElement, HTMLElement];
    fireEvent.mouseEnter(ada);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Ada Park');
    fireEvent.focus(bo);
    // the label swaps with an exit-then-enter transition
    await waitFor(() => expect(screen.getByRole('tooltip')).toHaveTextContent('Bo Lind'));
    expect(screen.getAllByRole('tooltip')).toHaveLength(1);
  });

  it('hides the tooltip 150ms after the pointer leaves, unless it re-enters', async () => {
    render(<SharedTooltipAvatars items={items} />);
    const [ada, bo] = screen.getAllByRole('listitem') as [HTMLElement, HTMLElement];
    fireEvent.mouseEnter(ada);
    fireEvent.mouseLeave(ada);
    fireEvent.mouseEnter(bo);
    await new Promise((resolve) => {
      setTimeout(resolve, 300);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    fireEvent.blur(bo);
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });
});
