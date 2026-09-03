// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives SlidingNumber (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SlidingNumber } from './sliding-number';

const meta: Meta<typeof SlidingNumber> = {
  title: 'Motion Primitives/SlidingNumber',
  component: SlidingNumber,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'number' },
    padStart: { control: 'boolean' },
    decimalSeparator: { control: 'text' },
  },
  args: { value: 1234, padStart: false, decimalSeparator: '.' },
};
export default meta;

type Story = StoryObj<typeof SlidingNumber>;

export const Counter: Story = {
  render: (args) => (
    <div className='text-4xl font-semibold tabular-nums text-foreground'>
      <SlidingNumber {...args} />
    </div>
  ),
};

export const WithDecimals: Story = {
  args: { value: 42.5 },
  render: (args) => (
    <div className='text-4xl font-semibold text-primary'>
      <SlidingNumber {...args} />
    </div>
  ),
};
