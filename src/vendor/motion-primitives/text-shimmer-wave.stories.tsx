// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TextShimmerWave (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextShimmerWave } from './text-shimmer-wave';

const meta: Meta<typeof TextShimmerWave> = {
  title: 'Motion Primitives/TextShimmerWave',
  component: TextShimmerWave,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    as: { control: 'text' },
    duration: { control: { type: 'range', min: 0.5, max: 4, step: 0.5 } },
    spread: { control: { type: 'range', min: 0.5, max: 4, step: 0.5 } },
    zDistance: { control: { type: 'range', min: 0, max: 40, step: 2 } },
    xDistance: { control: { type: 'range', min: -10, max: 10, step: 1 } },
    yDistance: { control: { type: 'range', min: -10, max: 10, step: 1 } },
    scaleDistance: { control: { type: 'range', min: 1, max: 1.5, step: 0.05 } },
    rotateYDistance: { control: { type: 'range', min: 0, max: 40, step: 2 } },
    className: { control: 'text' },
    transition: { control: 'object' },
  },
  args: { children: 'Loading assets…', duration: 1, spread: 1 },
};
export default meta;

type Story = StoryObj<typeof TextShimmerWave>;

export const Default: Story = {
  render: (args) => <TextShimmerWave {...args} className='text-2xl font-medium' />,
};

export const Heading: Story = {
  args: { children: 'Zephyrex UI', as: 'h1' },
  render: (args) => <TextShimmerWave {...args} className='text-4xl font-bold' />,
};
