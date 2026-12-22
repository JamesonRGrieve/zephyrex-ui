// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI AnimatedRays (MIT), unmodified.
// The drifting overlay uses Vengeance's `animate-aurora-bg` utility from its own
// global stylesheet (not vendored), so here the aurora renders still.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedRays } from './animated-rays';

const meta: Meta<typeof AnimatedRays> = {
  title: 'Vengeance UI/AnimatedRays',
  component: AnimatedRays,
  tags: ['autodocs'],
  decorators: [(Story) => <div className='h-[420px] w-full'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof AnimatedRays>;

export const Default: Story = {};

export const WithContent: Story = {
  args: { children: <h2 className='text-4xl font-bold'>Rays of light</h2> },
};
