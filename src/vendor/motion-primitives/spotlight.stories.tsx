// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Spotlight (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Spotlight } from './spotlight';

const meta: Meta<typeof Spotlight> = {
  title: 'Motion Primitives/Spotlight',
  component: Spotlight,
  tags: ['autodocs'],
  argTypes: {
    size: { control: { type: 'range', min: 80, max: 500, step: 20 } },
    className: { control: 'text' },
    springOptions: { control: 'object' },
  },
  args: { size: 200 },
};
export default meta;

type Story = StoryObj<typeof Spotlight>;

export const OnCard: Story = {
  render: (args) => (
    <div className='relative h-56 w-80 overflow-hidden rounded-lg border border-border bg-card'>
      <Spotlight {...args} className='from-primary/40 via-primary/10 to-transparent' />
      <div className='relative flex h-full items-center justify-center text-foreground'>Hover for spotlight</div>
    </div>
  ),
};

export const Wide: Story = {
  args: { size: 320 },
  render: (args) => (
    <div className='relative h-56 w-80 overflow-hidden rounded-lg bg-muted'>
      <Spotlight {...args} className='from-secondary/40 via-secondary/10 to-transparent' />
      <div className='relative flex h-full items-center justify-center text-foreground'>Wide spotlight</div>
    </div>
  ),
};
