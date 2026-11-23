// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy NumberTicker (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import NumberTicker from './basic-number-ticker';

const meta: Meta<typeof NumberTicker> = {
  title: 'Fancy/NumberTicker',
  component: NumberTicker,
  tags: ['autodocs'],
  argTypes: { from: { control: 'number' }, target: { control: 'number' }, autoStart: { control: 'boolean' } },
  args: { from: 0, target: 1250, autoStart: true, transition: { duration: 2, ease: 'easeOut' }, className: 'text-5xl font-bold tabular-nums' },
};
export default meta;
type Story = StoryObj<typeof NumberTicker>;

export const CountUp: Story = {};
export const CountDown: Story = { args: { from: 100, target: 0 } };
