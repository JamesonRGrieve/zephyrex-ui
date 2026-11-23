// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { GooeyInput } from './gooey-input';

describe('Aceternity/GooeyInput (vendored, unmodified)', () => {
  it('expands into a search field and reports typed values', async () => {
    const onValueChange = vi.fn();
    render(<GooeyInput placeholder='Search' onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('button'));
    const input = screen.getByPlaceholderText('Search');
    await userEvent.type(input, 'ab');
    expect(onValueChange).toHaveBeenLastCalledWith('ab');
  });

  it('starts from a default value', () => {
    render(<GooeyInput placeholder='Search' defaultValue='hello' />);
    expect(screen.getByPlaceholderText('Search')).toHaveValue('hello');
  });
});
