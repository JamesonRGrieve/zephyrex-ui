// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './input-otp';

describe('shadcn/InputOTP (vendored, unmodified)', () => {
  it('fills slots from typed digits and completes', async () => {
    const onComplete = vi.fn();
    const { container } = render(
      <InputOTP maxLength={3} onComplete={onComplete} aria-label='Code'>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
      </InputOTP>,
    );
    await userEvent.type(screen.getByRole('textbox'), '123');
    expect(screen.getByRole('textbox')).toHaveValue('123');
    expect(onComplete).toHaveBeenCalledWith('123');
    expect(container.textContent).toContain('1');
  });
});
