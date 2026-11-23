// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './checkbox';

describe('shadcn/Checkbox (vendored, unmodified)', () => {
  it('toggles and reports the new state', async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label='agree' onCheckedChange={onCheckedChange} />);
    const box = screen.getByRole('checkbox', { name: 'agree' });
    await userEvent.click(box);
    expect(box).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('toggles with the space key', async () => {
    render(<Checkbox aria-label='agree' />);
    const box = screen.getByRole('checkbox');
    box.focus();
    await userEvent.keyboard(' ');
    expect(box).toBeChecked();
  });

  it('does not toggle when disabled', async () => {
    render(<Checkbox aria-label='agree' disabled />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });
});
