// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui InputOTP (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from './input-otp';

const meta: Meta<typeof InputOTP> = { title: 'shadcn/InputOTP', component: InputOTP, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof InputOTP>;

export const SixDigits: Story = {
  render: () => (
    <InputOTP maxLength={6} aria-label='One-time code'>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
};
