// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives MorphingDialog (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from './morphing-dialog';

const meta: Meta<typeof MorphingDialog> = {
  title: 'Motion Primitives/MorphingDialog',
  component: MorphingDialog,
  tags: ['autodocs'],
  argTypes: {
    transition: { control: 'object' },
  },
  args: {
    transition: { type: 'spring', bounce: 0.05, duration: 0.3 },
  },
};
export default meta;

type Story = StoryObj<typeof MorphingDialog>;

export const CardToDialog: Story = {
  render: (args) => (
    <MorphingDialog {...args}>
      <MorphingDialogTrigger className='rounded-lg border border-border bg-card p-4 text-left text-foreground'>
        <MorphingDialogTitle className='font-medium'>Project Zephyrex</MorphingDialogTitle>
        <MorphingDialogDescription className='text-sm text-muted-foreground'>
          Click to expand
        </MorphingDialogDescription>
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent className='relative w-80 rounded-xl bg-card p-6 text-foreground'>
          <MorphingDialogTitle className='text-lg font-semibold'>Project Zephyrex</MorphingDialogTitle>
          <MorphingDialogDescription className='mt-2 text-muted-foreground'>
            A cohesive, animated React component library shared across the fleet.
          </MorphingDialogDescription>
          <MorphingDialogClose className='text-muted-foreground' />
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  ),
};

export const IconTrigger: Story = {
  render: (args) => (
    <MorphingDialog {...args}>
      <MorphingDialogTrigger className='rounded-full bg-primary px-4 py-2 text-primary-foreground'>
        Details
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent className='relative w-72 rounded-xl bg-card p-6 text-foreground'>
          <MorphingDialogTitle className='font-semibold'>More details</MorphingDialogTitle>
          <MorphingDialogClose className='text-muted-foreground' />
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  ),
};
