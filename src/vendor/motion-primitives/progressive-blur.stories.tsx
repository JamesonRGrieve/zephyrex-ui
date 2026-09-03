// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives ProgressiveBlur (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ProgressiveBlur } from './progressive-blur';

const meta: Meta<typeof ProgressiveBlur> = {
  title: 'Motion Primitives/ProgressiveBlur',
  component: ProgressiveBlur,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
    blurLayers: { control: { type: 'range', min: 2, max: 16, step: 1 } },
    blurIntensity: { control: { type: 'range', min: 0.05, max: 2, step: 0.05 } },
    className: { control: 'text' },
  },
  args: { direction: 'bottom', blurLayers: 8, blurIntensity: 0.25 },
};
export default meta;

type Story = StoryObj<typeof ProgressiveBlur>;

export const OverImage: Story = {
  render: (args) => (
    <div className='relative h-56 w-80 overflow-hidden rounded-lg bg-linear-to-br from-primary to-secondary'>
      <div className='flex h-full items-center justify-center text-primary-foreground'>Content</div>
      <ProgressiveBlur {...args} className='absolute inset-x-0 bottom-0 h-24' />
    </div>
  ),
};

export const TopFade: Story = {
  args: { direction: 'top', blurLayers: 6 },
  render: (args) => (
    <div className='relative h-56 w-80 overflow-hidden rounded-lg bg-muted'>
      <div className='flex h-full items-center justify-center text-foreground'>Scrollable</div>
      <ProgressiveBlur {...args} className='absolute inset-x-0 top-0 h-24' />
    </div>
  ),
};
