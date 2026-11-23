// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedGradientText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedGradientText } from './animated-gradient-text';

const meta: Meta<typeof AnimatedGradientText> = {
  title: 'Magic UI/AnimatedGradientText',
  component: AnimatedGradientText,
  tags: ['autodocs'],
  argTypes: {
    speed: { control: { type: 'range', min: 0.25, max: 4, step: 0.25 } },
    colorFrom: { control: 'color' },
    colorTo: { control: 'color' },
    children: { control: 'text' },
  },
  args: { speed: 1, colorFrom: '#ffaa40', colorTo: '#9c40ff', children: 'Introducing zephyrex' },
};
export default meta;

type Story = StoryObj<typeof AnimatedGradientText>;

export const Default: Story = {
  render: (args) => <AnimatedGradientText {...args} className='text-4xl font-bold' />,
};

export const BrandColors: Story = {
  args: { colorFrom: '#6d28d9', colorTo: '#22d3ee', children: 'Purple to cyan' },
  render: Default.render,
};

export const Fast: Story = {
  args: { speed: 3, children: 'Faster shimmer' },
  render: Default.render,
};
