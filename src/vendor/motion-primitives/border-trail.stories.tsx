// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives BorderTrail (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BorderTrail } from './border-trail';

const meta: Meta<typeof BorderTrail> = {
  title: 'Motion Primitives/BorderTrail',
  component: BorderTrail,
  tags: ['autodocs'],
  argTypes: {
    size: { control: { type: 'range', min: 20, max: 160, step: 10 } },
    className: { control: 'text' },
    transition: { control: 'object' },
    style: { control: 'object' },
    onAnimationComplete: { action: 'animationComplete' },
  },
  args: { size: 60 },
};
export default meta;

type Story = StoryObj<typeof BorderTrail>;

export const Card: Story = {
  render: (args) => (
    <div className='relative flex h-40 w-64 items-center justify-center rounded-lg border border-border bg-card text-foreground'>
      Hover-free glowing trail
      <BorderTrail {...args} className='bg-primary' />
    </div>
  ),
};

export const Chip: Story = {
  args: { size: 40 },
  render: (args) => (
    <div className='relative inline-flex items-center rounded-full border border-border bg-muted px-4 py-1 text-sm text-foreground'>
      Live
      <BorderTrail {...args} className='bg-primary' />
    </div>
  ),
};
