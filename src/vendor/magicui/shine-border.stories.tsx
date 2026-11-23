// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ShineBorder (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ShineBorder } from './shine-border';

const meta: Meta<typeof ShineBorder> = {
  title: 'Magic UI/ShineBorder',
  component: ShineBorder,
  tags: ['autodocs'],
  argTypes: {
    borderWidth: { control: { type: 'range', min: 1, max: 8, step: 1 } },
    duration: { control: { type: 'range', min: 2, max: 30, step: 1 } },
    shineColor: { control: 'object' },
  },
  args: { borderWidth: 2, duration: 14, shineColor: ['#A07CFE', '#FE8FB5', '#FFBE7B'] },
  decorators: [
    (Story) => (
      <div className='relative w-80 overflow-hidden rounded-lg border bg-card p-6 text-card-foreground'>
        <Story />
        <h3 className='text-lg font-semibold'>Shine border</h3>
        <p className='text-sm text-muted-foreground'>An animated border around a card.</p>
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof ShineBorder>;

export const Default: Story = {};

export const SingleColor: Story = { args: { shineColor: '#7c3aed' } };

export const ThickSlow: Story = { args: { borderWidth: 6, duration: 28 } };
