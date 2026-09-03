// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI NumberTicker (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { NumberTicker } from './number-ticker';

const meta: Meta<typeof NumberTicker> = {
  title: 'Magic UI/NumberTicker',
  component: NumberTicker,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'number' } },
    startValue: { control: { type: 'number' } },
    direction: { control: 'radio', options: ['up', 'down'] },
    delay: { control: { type: 'range', min: 0, max: 3, step: 0.25 } },
    decimalPlaces: { control: { type: 'range', min: 0, max: 4, step: 1 } },
  },
  args: { value: 1024, startValue: 0, direction: 'up', delay: 0, decimalPlaces: 0 },
};
export default meta;

type Story = StoryObj<typeof NumberTicker>;

export const CountUp: Story = {
  render: (args) => <NumberTicker {...args} className='text-5xl font-bold text-primary' />,
};

export const CountDown: Story = {
  args: { value: 0, startValue: 500, direction: 'down' },
  render: CountUp.render,
};

export const Decimals: Story = {
  args: { value: 99.95, decimalPlaces: 2 },
  render: CountUp.render,
};
