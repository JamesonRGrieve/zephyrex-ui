// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Sparkles (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SparklesCore } from './sparkles';

const meta: Meta<typeof SparklesCore> = {
  title: 'Aceternity/Sparkles',
  component: SparklesCore,
  tags: ['autodocs'],
  args: { background: 'transparent', minSize: 0.6, maxSize: 1.4, particleDensity: 100, particleColor: '#FFFFFF', className: 'h-full w-full' },
  render: (args) => (
    <div className='relative h-[300px] w-full bg-black'>
      <SparklesCore {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof SparklesCore>;

export const Default: Story = {};
export const DenseViolet: Story = { args: { particleDensity: 600, particleColor: '#a855f7', speed: 4 } };
