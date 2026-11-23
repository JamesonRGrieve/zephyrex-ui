// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Meteors (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Meteors } from './meteors';

const meta: Meta<typeof Meteors> = {
  title: 'Magic UI/Meteors',
  component: Meteors,
  tags: ['autodocs'],
  argTypes: {
    number: { control: { type: 'range', min: 1, max: 60, step: 1 } },
    angle: { control: { type: 'range', min: 0, max: 360, step: 5 } },
    minDelay: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
    maxDelay: { control: { type: 'range', min: 0, max: 4, step: 0.1 } },
    minDuration: { control: { type: 'range', min: 1, max: 10, step: 1 } },
    maxDuration: { control: { type: 'range', min: 2, max: 20, step: 1 } },
  },
  args: { number: 20, angle: 215, minDelay: 0.2, maxDelay: 1.2, minDuration: 2, maxDuration: 10 },
  decorators: [
    (Story) => (
      <div className='relative h-80 w-full overflow-hidden rounded-lg border bg-background'>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Meteors>;

export const Default: Story = {};

export const Sparse: Story = { args: { number: 5 } };

export const Steep: Story = { args: { angle: 260, number: 30 } };
