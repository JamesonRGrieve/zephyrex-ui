// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Calendar } from './calendar';

describe('shadcn/Calendar (vendored, unmodified)', () => {
  it('renders the month as a grid of days', () => {
    render(<Calendar mode='single' defaultMonth={new Date(2026, 10)} />);
    expect(screen.getByRole('grid')).toBeInTheDocument();
    expect(screen.getByText('November 2026')).toBeInTheDocument();
  });

  it('reports the picked day', async () => {
    const onSelect = vi.fn();
    render(<Calendar mode='single' defaultMonth={new Date(2026, 10)} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: /November 23(rd|), 2026/ }));
    const picked = onSelect.mock.calls[0]?.[0] as Date;
    expect(picked.getDate()).toBe(23);
  });

  it('moves to the next month', async () => {
    render(<Calendar mode='single' defaultMonth={new Date(2026, 10)} />);
    await userEvent.click(screen.getByRole('button', { name: /next month/i }));
    expect(screen.getByText('December 2026')).toBeInTheDocument();
  });
});
