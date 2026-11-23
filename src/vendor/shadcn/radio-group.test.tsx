// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { RadioGroup, RadioGroupItem } from './radio-group';

const renderGroup = (onValueChange = vi.fn()) =>
  render(
    <RadioGroup defaultValue='a' aria-label='choice' onValueChange={onValueChange}>
      <RadioGroupItem value='a' aria-label='A' />
      <RadioGroupItem value='b' aria-label='B' />
    </RadioGroup>,
  );

describe('shadcn/RadioGroup (vendored, unmodified)', () => {
  it('starts with the default value checked', () => {
    renderGroup();
    expect(screen.getByRole('radio', { name: 'A' })).toBeChecked();
  });

  it('selects one option at a time and reports it', async () => {
    const onValueChange = vi.fn();
    renderGroup(onValueChange);
    await userEvent.click(screen.getByRole('radio', { name: 'B' }));
    expect(screen.getByRole('radio', { name: 'B' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'A' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('b');
  });

  it('moves between options with the arrow keys', async () => {
    renderGroup();
    screen.getByRole('radio', { name: 'A' }).focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'B' })).toHaveFocus();
  });
});
