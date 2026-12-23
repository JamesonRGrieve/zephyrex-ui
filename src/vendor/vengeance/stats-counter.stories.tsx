// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI StatsCounter (MIT), unmodified. It counts once,
// when it first scrolls into view.
import type { Meta, StoryObj } from '@storybook/react';
import StatsCounter from './stats-counter';

const meta: Meta<typeof StatsCounter> = {
  title: 'Vengeance UI/StatsCounter',
  component: StatsCounter,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'number' },
    duration: { control: { type: 'range', min: 0.2, max: 5, step: 0.1 } },
    decimals: { control: { type: 'range', min: 0, max: 3, step: 1 } },
  },
  args: { value: 12500, duration: 1.5, prefix: '', suffix: '+', decimals: 0, className: 'text-5xl font-bold' },
};
export default meta;

type Story = StoryObj<typeof StatsCounter>;

export const Users: Story = {};

export const Revenue: Story = { args: { value: 4.2, prefix: '$', suffix: 'M', decimals: 1 } };

export const Percentage: Story = { args: { value: 99.95, suffix: '%', decimals: 2, duration: 3 } };
