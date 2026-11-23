// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Confetti / ConfettiButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Confetti, ConfettiButton } from './confetti';

const meta: Meta<typeof Confetti> = {
  title: 'Magic UI/Confetti',
  component: Confetti,
  tags: ['autodocs'],
  argTypes: {
    manualstart: { control: 'boolean' },
  },
  args: { manualstart: true },
};
export default meta;

type Story = StoryObj<typeof Confetti>;

export const FullScreen: Story = {
  render: (args) => (
    <div className='relative h-64 w-full rounded-xl bg-muted'>
      <Confetti {...args} className='pointer-events-none absolute inset-0 size-full' />
      <p className='p-4 text-foreground'>Confetti canvas overlay</p>
    </div>
  ),
};

export const Button: Story = {
  render: () => (
    <ConfettiButton className='bg-primary text-primary-foreground'>Celebrate 🎉</ConfettiButton>
  ),
};
