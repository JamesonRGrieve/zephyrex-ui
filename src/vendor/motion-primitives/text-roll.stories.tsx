// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TextRoll (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextRoll } from './text-roll';

const meta: Meta<typeof TextRoll> = {
  title: 'Motion Primitives/TextRoll',
  component: TextRoll,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    duration: { control: { type: 'range', min: 0.1, max: 2, step: 0.1 } },
    className: { control: 'text' },
    transition: { control: 'object' },
    variants: { control: 'object' },
    onAnimationComplete: { action: 'animationComplete' },
  },
  args: { children: 'Rolling text', duration: 0.5 },
};
export default meta;

type Story = StoryObj<typeof TextRoll>;

export const Default: Story = {
  render: (args) => <TextRoll {...args} className='text-3xl font-bold text-foreground' />,
};

export const Slow: Story = {
  args: { duration: 1, children: 'Zephyrex' },
  render: (args) => <TextRoll {...args} className='text-3xl font-bold text-primary' />,
};
