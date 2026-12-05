// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI EnhancedGlowingButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import EnhancedGlowingButton from './glow-button';

const meta: Meta<typeof EnhancedGlowingButton> = {
  title: 'Cult UI/GlowButton',
  component: EnhancedGlowingButton,
  tags: ['autodocs'],
  argTypes: { glowColor: { control: 'color' }, textColor: { control: 'color' }, backgroundColor: { control: 'color' } },
  args: { href: '#start', text: 'Get started' },
};
export default meta;
type Story = StoryObj<typeof EnhancedGlowingButton>;

export const Default: Story = {};
export const Dark: Story = { args: { backgroundColor: '#111827', textColor: 'white', glowColor: '#60a5fa' } };
