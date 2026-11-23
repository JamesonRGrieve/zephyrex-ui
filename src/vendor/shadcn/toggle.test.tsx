// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Toggle, toggleVariants } from './toggle';

describe('shadcn/Toggle (vendored, unmodified)', () => {
  it('toggles aria-pressed and reports the state', async () => {
    const onPressedChange = vi.fn();
    render(
      <Toggle aria-label='Bold' onPressedChange={onPressedChange}>
        B
      </Toggle>,
    );
    const toggle = screen.getByRole('button', { name: 'Bold' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(onPressedChange).toHaveBeenCalledWith(true);
  });

  it('exposes its variant classes', () => {
    expect(toggleVariants({ variant: 'outline' })).toContain('border');
  });
});
