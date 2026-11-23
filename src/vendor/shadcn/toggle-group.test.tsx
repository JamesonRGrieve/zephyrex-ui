// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ToggleGroup, ToggleGroupItem } from './toggle-group';

describe('shadcn/ToggleGroup (vendored, unmodified)', () => {
  it('selects a single value at a time', async () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup type='single' onValueChange={onValueChange}>
        <ToggleGroupItem value='a' aria-label='A' />
        <ToggleGroupItem value='b' aria-label='B' />
      </ToggleGroup>,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'A' }));
    await userEvent.click(screen.getByRole('radio', { name: 'B' }));
    expect(screen.getByRole('radio', { name: 'B' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'A' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith('b');
  });

  it('passes the group variant to every item', () => {
    render(
      <ToggleGroup type='multiple' variant='outline'>
        <ToggleGroupItem value='a' aria-label='A' />
      </ToggleGroup>,
    );
    expect(screen.getByRole('button', { name: 'A' })).toHaveClass('border');
  });
});
