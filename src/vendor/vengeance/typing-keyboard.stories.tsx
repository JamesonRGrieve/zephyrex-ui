// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI TypingKeyboard (MIT), unmodified.
// Upstream writes each typed character with innerHTML, so autoTypeText must be trusted text.
import type { Meta, StoryObj } from '@storybook/react';
import { TypingKeyboard } from './typing-keyboard';

const meta: Meta<typeof TypingKeyboard> = {
  title: 'Vengeance UI/TypingKeyboard',
  component: TypingKeyboard,
  tags: ['autodocs'],
  argTypes: {
    autoTypeText: { control: 'text' },
    scale: { control: { type: 'range', min: 0.3, max: 1.2, step: 0.05 } },
    accentColor: { control: 'color' },
    secondaryAccent: { control: 'color' },
  },
  args: { scale: 0.8, accentColor: '#3b82f6', secondaryAccent: '#a855f7' },
  decorators: [(Story) => <div className='h-[520px] w-full'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof TypingKeyboard>;

export const Default: Story = {};

export const CustomText: Story = {
  args: { autoTypeText: 'Zephyrex UI, typed one key at a time.      ', accentColor: '#7c3aed', secondaryAccent: '#f59e0b' },
};
