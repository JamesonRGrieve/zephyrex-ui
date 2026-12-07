// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI FluidAIWorkloads illustration (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FluidAIWorkloads } from './fluid-ai-workloads';

const meta: Meta<typeof FluidAIWorkloads> = {
  title: 'Cult UI/FluidAIWorkloads',
  component: FluidAIWorkloads,
  tags: ['autodocs'],
  argTypes: {
    lineColorTop: { control: 'color' },
    lineColorUpperMid: { control: 'color' },
    lineColorLowerMid: { control: 'color' },
    lineColorBottom: { control: 'color' },
  },
};
export default meta;
type Story = StoryObj<typeof FluidAIWorkloads>;

export const Default: Story = {};
export const Large: Story = { args: { width: 896, height: 390 } };
export const Mono: Story = { args: { lineColorTop: '#888', lineColorUpperMid: '#888', lineColorLowerMid: '#888', lineColorBottom: '#888' } };
