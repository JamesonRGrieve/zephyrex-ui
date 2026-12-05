// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI TextAnimate (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextAnimate } from './text-animate';

const meta: Meta<typeof TextAnimate> = {
  title: 'Cult UI/TextAnimate',
  component: TextAnimate,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['fadeIn', 'fadeInUp', 'popIn', 'shiftInUp', 'rollIn', 'whipIn', 'whipInUp', 'calmInUp'] },
  },
  args: { text: 'Animated headline' },
};
export default meta;
type Story = StoryObj<typeof TextAnimate>;

export const WhipInUp: Story = {};
export const FadeIn: Story = { args: { type: 'fadeIn' } };
export const PopIn: Story = { args: { type: 'popIn' } };
export const RollIn: Story = { args: { type: 'rollIn', text: 'Rolling in word by word' } };
export const WhipIn: Story = { args: { type: 'whipIn', text: 'Whip it in' } };
