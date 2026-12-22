// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI LightLines (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LightLines } from './light-lines';

const meta: Meta<typeof LightLines> = {
  title: 'Vengeance UI/LightLines',
  component: LightLines,
  tags: ['autodocs'],
  argTypes: {
    linesOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.01 } },
    lightsOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    speedMultiplier: { control: { type: 'range', min: 0.25, max: 4, step: 0.25 } },
    gradientFrom: { control: 'color' },
    gradientTo: { control: 'color' },
    lightColor: { control: 'color' },
    lineColor: { control: 'color' },
  },
  args: { linesOpacity: 0.05, lightsOpacity: 0.9, speedMultiplier: 1, gradientFrom: '#2462F6', gradientTo: '#5999F8' },
  decorators: [(Story) => <div className='relative h-[420px] w-full overflow-hidden'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof LightLines>;

export const Default: Story = {};

export const WithContent: Story = {
  args: {
    gradientFrom: '#1e1b4b',
    gradientTo: '#7c3aed',
    children: (
      <div className='flex h-full items-center justify-center'>
        <h2 className='text-4xl font-bold text-white'>Light lines</h2>
      </div>
    ),
  },
};
