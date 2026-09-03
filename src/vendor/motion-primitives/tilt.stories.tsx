// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Tilt (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Tilt } from './tilt';

const meta: Meta<typeof Tilt> = {
  title: 'Motion Primitives/Tilt',
  component: Tilt,
  tags: ['autodocs'],
  argTypes: {
    rotationFactor: { control: { type: 'range', min: 0, max: 45, step: 1 } },
    isRevese: { control: 'boolean' },
    className: { control: 'text' },
    style: { control: 'object' },
    springOptions: { control: 'object' },
  },
  args: { rotationFactor: 15, isRevese: false },
};
export default meta;

type Story = StoryObj<typeof Tilt>;

export const Card: Story = {
  render: (args) => (
    <div className='flex h-56 items-center justify-center'>
      <Tilt {...args} className='rounded-xl'>
        <div className='flex h-40 w-56 items-center justify-center rounded-xl border border-border bg-card text-foreground'>
          Tilt me
        </div>
      </Tilt>
    </div>
  ),
};

export const Reverse: Story = {
  args: { isRevese: true, rotationFactor: 25 },
  render: (args) => (
    <div className='flex h-56 items-center justify-center'>
      <Tilt {...args} className='rounded-xl'>
        <div className='flex h-40 w-56 items-center justify-center rounded-xl bg-primary text-primary-foreground'>
          Reverse tilt
        </div>
      </Tilt>
    </div>
  ),
};
