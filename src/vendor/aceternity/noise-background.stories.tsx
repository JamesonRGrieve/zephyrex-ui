// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Noise Background (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { NoiseBackground } from './noise-background';

const meta: Meta<typeof NoiseBackground> = {
  title: 'Aceternity/NoiseBackground',
  component: NoiseBackground,
  tags: ['autodocs'],
  args: {
    containerClassName: 'w-fit p-2 rounded-full',
    children: <button type='button' className='rounded-full bg-white px-4 py-2 text-black'>Start publishing →</button>,
  },
};
export default meta;
type Story = StoryObj<typeof NoiseBackground>;

export const Default: Story = {};
export const CustomColors: Story = { args: { gradientColors: ['rgb(20, 184, 166)', 'rgb(99, 102, 241)'], noiseIntensity: 0.4 } };
export const Still: Story = { args: { animating: false, backdropBlur: true } };
