// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Input } from './input';

describe('shadcn/Input (vendored, unmodified)', () => {
  it('renders and accepts typed input', async () => {
    render(<Input aria-label='name' />);
    await userEvent.type(screen.getByLabelText('name'), 'hi');
    expect(screen.getByLabelText('name')).toHaveValue('hi');
  });

  it('forwards the type prop', () => {
    render(<Input aria-label='pw' type='password' />);
    expect(screen.getByLabelText('pw')).toHaveAttribute('type', 'password');
  });
});
