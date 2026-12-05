// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DirectionAwareTabs } from './direction-aware-tabs';

const TABS = [
  { id: 0, label: 'One', content: <p>First panel</p> },
  { id: 1, label: 'Two', content: <p>Second panel</p> },
];

describe('Cult UI/DirectionAwareTabs (vendored, unmodified)', () => {
  it('shows the first tab and switches on click, calling onChange', async () => {
    const onChange = vi.fn();
    render(<DirectionAwareTabs tabs={TABS} onChange={onChange} />);
    expect(screen.getByText('First panel')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'One' })).toHaveClass('text-white');
    // Clicks are ignored while the panel animates in; retry until one lands.
    await waitFor(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Two' }));
      expect(screen.getByText('Second panel')).toBeInTheDocument();
    });
    expect(onChange).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Two' })).toHaveClass('text-white');
  });

  it('ignores a click on the active tab', () => {
    const onChange = vi.fn();
    render(<DirectionAwareTabs tabs={TABS} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'One' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('applies outer and inner radius when rounded is set', () => {
    render(<DirectionAwareTabs tabs={TABS} rounded='rounded-lg' roundedInner='rounded-md' className='bar' />);
    const button = screen.getByRole('button', { name: 'One' });
    expect(button).toHaveClass('rounded-md');
    expect(button.parentElement).toHaveClass('rounded-lg', 'bar');
  });
});
