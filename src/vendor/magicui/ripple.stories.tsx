// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Ripple (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Ripple } from './ripple';

const meta: Meta<typeof Ripple> = {
  title: 'Magic UI/Ripple',
  component: Ripple,
  tags: ['autodocs'],
  argTypes: {
    mainCircleSize: { control: { type: 'range', min: 50, max: 400, step: 10 } },
    mainCircleOpacity: { control: { type: 'range', min: 0.05, max: 1, step: 0.01 } },
    numCircles: { control: { type: 'range', min: 1, max: 12, step: 1 } },
  },
  args: { mainCircleSize: 210, mainCircleOpacity: 0.24, numCircles: 8 },
  decorators: [
    (Story) => (
      <div className='relative flex h-96 w-full items-center justify-center overflow-hidden rounded-lg border bg-background'>
        <p className='z-10 text-2xl font-semibold text-foreground'>Ripple</p>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Ripple>;

export const Default: Story = {};

export const FewLargeCircles: Story = { args: { numCircles: 3, mainCircleSize: 300 } };
