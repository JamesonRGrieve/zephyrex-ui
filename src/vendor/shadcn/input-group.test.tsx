// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from './input-group';

describe('shadcn/InputGroup (vendored, unmodified)', () => {
  it('groups an input with addons', async () => {
    const onClick = vi.fn();
    render(
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label='Handle' />
        <InputGroupAddon align='inline-end'>
          <InputGroupButton onClick={onClick}>Check</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );
    expect(screen.getAllByRole('group')[0]).toHaveAttribute('data-slot', 'input-group');
    await userEvent.type(screen.getByRole('textbox', { name: 'Handle' }), 'zx');
    expect(screen.getByRole('textbox')).toHaveValue('zx');
    await userEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('focuses the input when an addon is clicked', async () => {
    render(
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label='Handle' />
      </InputGroup>,
    );
    await userEvent.click(screen.getByText('@'));
    expect(screen.getByRole('textbox')).toHaveFocus();
  });
});
