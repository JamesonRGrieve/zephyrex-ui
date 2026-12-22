// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI RadialGlowButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { RadialGlowButton } from './radial-glow-button';

const meta: Meta<typeof RadialGlowButton> = {
  title: 'Vengeance UI/RadialGlowButton',
  component: RadialGlowButton,
  tags: ['autodocs'],
  argTypes: { children: { control: 'text' }, disabled: { control: 'boolean' } },
  args: { children: 'Get Extension' },
  decorators: [(Story) => <div className='flex h-40 items-center justify-center bg-black'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof RadialGlowButton>;

export const Default: Story = {};

export const CustomLabel: Story = { args: { children: 'Start free trial' } };
