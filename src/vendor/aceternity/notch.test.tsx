// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Notch } from './notch';

describe('Aceternity/Notch (vendored, unmodified)', () => {
  it('opens a group and selects an option', async () => {
    const onChange = vi.fn();
    render(<Notch items={[{ id: 'theme', label: 'Theme', options: [{ id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }], onChange }]} />);
    await userEvent.click(screen.getByRole('button', { name: /Theme/ }));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('option', { name: /Dark/ }));
    expect(onChange).toHaveBeenCalledWith('dark', expect.objectContaining({ id: 'dark' }));
  });
});
