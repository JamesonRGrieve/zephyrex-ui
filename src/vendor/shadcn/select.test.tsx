// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

describe('shadcn/Select (vendored, unmodified)', () => {
  it('shows the placeholder in a combobox trigger', () => {
    render(
      <Select>
        <SelectTrigger aria-label='Fruit'>
          <SelectValue placeholder='Pick one' />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='apple'>Apple</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Fruit' });
    expect(trigger).toHaveTextContent('Pick one');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the selected value', () => {
    render(
      <Select defaultValue='banana'>
        <SelectTrigger aria-label='Fruit'>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='apple'>Apple</SelectItem>
          <SelectItem value='banana'>Banana</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(screen.getByRole('combobox')).toHaveTextContent('Banana');
  });

  it('lists its options when open', () => {
    render(
      <Select open>
        <SelectTrigger aria-label='Fruit'>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='apple'>Apple</SelectItem>
          <SelectItem value='banana'>Banana</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(screen.getAllByRole('option')).toHaveLength(2);
  });
});
