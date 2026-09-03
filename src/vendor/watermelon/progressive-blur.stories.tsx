// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Watermelon UI ProgressiveBlur (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ProgressiveBlur } from './progressive-blur';

const meta: Meta<typeof ProgressiveBlur> = {
  title: 'Watermelon UI/ProgressiveBlur',
  component: ProgressiveBlur,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
    blurLayers: { control: { type: 'range', min: 2, max: 16, step: 1 } },
    blurIntensity: { control: { type: 'range', min: 0.05, max: 2, step: 0.05 } },
  },
  args: { direction: 'bottom', blurLayers: 8, blurIntensity: 0.25 },
};
export default meta;

type Story = StoryObj<typeof ProgressiveBlur>;

export const OverImage: Story = {
  render: (args) => (
    <div className='relative h-64 w-96 overflow-hidden rounded-xl bg-gradient-to-br from-primary to-accent'>
      <div className='absolute inset-0 flex items-end p-4'>
        <span className='text-lg font-semibold text-primary-foreground'>Fades under the blur</span>
      </div>
      <ProgressiveBlur {...args} className='absolute inset-x-0 bottom-0 h-24' />
    </div>
  ),
};
