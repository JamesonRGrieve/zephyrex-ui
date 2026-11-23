// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ProgressiveBlur (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ProgressiveBlur } from './progressive-blur';

const meta: Meta<typeof ProgressiveBlur> = {
  title: 'Magic UI/ProgressiveBlur',
  component: ProgressiveBlur,
  tags: ['autodocs'],
  argTypes: {
    position: { control: 'radio', options: ['top', 'bottom', 'both'] },
    height: { control: 'text' },
    blurLevels: { control: 'object' },
  },
  args: { position: 'bottom', height: '30%' },
  decorators: [
    (Story) => (
      <div className='relative h-72 w-80 overflow-hidden rounded-lg border'>
        <div className='space-y-2 p-4'>
          {Array.from({ length: 14 }, (_, i) => (
            <p key={i} className='text-sm text-foreground'>
              List row {i + 1}
            </p>
          ))}
        </div>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof ProgressiveBlur>;

export const Bottom: Story = {};

export const Top: Story = { args: { position: 'top' } };

export const Both: Story = { args: { position: 'both' } };

export const Gentle: Story = { args: { blurLevels: [0.5, 1, 2, 4], height: '50%' } };
