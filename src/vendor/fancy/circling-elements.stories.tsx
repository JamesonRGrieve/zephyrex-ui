// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy CirclingElements (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import CirclingElements from './circling-elements';

const meta: Meta<typeof CirclingElements> = {
  title: 'Fancy/CirclingElements',
  component: CirclingElements,
  tags: ['autodocs'],
  argTypes: {
    radius: { control: { type: 'range', min: 40, max: 200, step: 10 } },
    duration: { control: { type: 'range', min: 2, max: 30, step: 1 } },
    direction: { control: 'radio', options: ['normal', 'reverse'] },
    pauseOnHover: { control: 'boolean' },
  },
  args: { radius: 100, duration: 10, direction: 'normal', pauseOnHover: true },
  render: (args) => (
    <div className='flex h-72 items-center justify-center'>
      <CirclingElements {...args}>
        {['A', 'B', 'C', 'D'].map((l) => (
          <span key={l} className='flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground'>
            {l}
          </span>
        ))}
      </CirclingElements>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof CirclingElements>;

export const Default: Story = {};
export const Reverse: Story = { args: { direction: 'reverse', radius: 60 } };
