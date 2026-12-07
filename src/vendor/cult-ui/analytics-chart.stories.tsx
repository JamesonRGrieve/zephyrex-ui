// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI AnalyticsLineChart (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnalyticsLineChart } from './analytics-chart';

const meta: Meta<typeof AnalyticsLineChart> = {
  title: 'Cult UI/AnalyticsChart',
  component: AnalyticsLineChart,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof AnalyticsLineChart>;

export const Default: Story = {};
export const Signups: Story = {
  args: {
    valueLabel: 'signups',
    pinnedIndices: [0],
    gridLines: 3,
    data: [
      { date: '2026-01-01', label: 'trial', value: 120 },
      { date: '2026-02-01', label: 'trial', value: 340 },
      { date: '2026-03-01', label: 'trial', value: 290 },
    ],
  },
};
