// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Liquid Glass (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { sampleImage } from './samples.fixture';
import { LiquidGlass } from './liquid-glass';

const meta: Meta<typeof LiquidGlass> = {
  title: 'Aceternity/LiquidGlass',
  component: LiquidGlass,
  tags: ['autodocs'],
  args: { className: 'px-8 py-4', children: <span className='text-lg font-semibold'>Liquid glass</span> },
  render: (args) => (
    <div className='flex h-[400px] items-center justify-center bg-cover' style={{ backgroundImage: `url("${sampleImage(9, 'Backdrop')}")` }}>
      <LiquidGlass {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof LiquidGlass>;

export const Pill: Story = {};
export const Card: Story = { args: { radius: 24, bevelDepth: 20, scale: 70, aberration: 8, frost: 0.8, tint: 0.2, contentClassName: 'p-6' } };
