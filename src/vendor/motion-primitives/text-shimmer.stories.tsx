// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TextShimmer (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextShimmer } from './text-shimmer';

const meta: Meta<typeof TextShimmer> = {
  title: 'Motion Primitives/TextShimmer',
  component: TextShimmer,
  tags: ['autodocs'],
  args: { children: 'Loading the future…' },
  argTypes: {
    duration: { control: { type: 'range', min: 0.5, max: 5, step: 0.5 } },
    spread: { control: { type: 'range', min: 1, max: 6, step: 1 } },
  },
};
export default meta;

type Story = StoryObj<typeof TextShimmer>;

export const Default: Story = {};
export const Fast: Story = { args: { duration: 1 } };
export const Heading: Story = { args: { children: 'Zephyrex UI', className: 'text-4xl font-bold', as: 'h1' } };
