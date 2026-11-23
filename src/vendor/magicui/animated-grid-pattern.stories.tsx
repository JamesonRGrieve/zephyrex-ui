// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedGridPattern (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedGridPattern } from './animated-grid-pattern';

const meta: Meta<typeof AnimatedGridPattern> = {
  title: 'Magic UI/AnimatedGridPattern',
  component: AnimatedGridPattern,
  tags: ['autodocs'],
  argTypes: {
    width: { control: { type: 'range', min: 10, max: 100, step: 1 } },
    height: { control: { type: 'range', min: 10, max: 100, step: 1 } },
    numSquares: { control: { type: 'range', min: 1, max: 200, step: 1 } },
    maxOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    duration: { control: { type: 'range', min: 1, max: 10, step: 0.5 } },
    repeatDelay: { control: { type: 'range', min: 0, max: 5, step: 0.5 } },
    strokeDasharray: { control: { type: 'number' } },
    x: { control: { type: 'number' } },
    y: { control: { type: 'number' } },
  },
  args: { width: 40, height: 40, numSquares: 50, maxOpacity: 0.5, duration: 4, repeatDelay: 0.5 },
};
export default meta;

type Story = StoryObj<typeof AnimatedGridPattern>;

export const Default: Story = {
  render: (args) => (
    <div className='relative h-64 w-full overflow-hidden rounded-xl bg-background'>
      <AnimatedGridPattern {...args} className='text-primary/40' />
    </div>
  ),
};

export const Dense: Story = {
  args: { width: 24, height: 24, numSquares: 120 },
  render: Default.render,
};

export const Dashed: Story = {
  args: { strokeDasharray: 4 },
  render: Default.render,
};
