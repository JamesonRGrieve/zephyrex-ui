// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives MorphingPopover (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MorphingPopover, MorphingPopoverContent, MorphingPopoverTrigger } from './morphing-popover';

const meta: Meta<typeof MorphingPopover> = {
  title: 'Motion Primitives/MorphingPopover',
  component: MorphingPopover,
  tags: ['autodocs'],
  argTypes: {
    defaultOpen: { control: 'boolean' },
    open: { control: 'boolean' },
    className: { control: 'text' },
    transition: { control: 'object' },
    variants: { control: 'object' },
    onOpenChange: { action: 'openChange' },
  },
  args: { defaultOpen: false },
};
export default meta;

type Story = StoryObj<typeof MorphingPopover>;

export const Note: Story = {
  render: (args) => (
    <div className='flex h-48 items-center justify-center'>
      <MorphingPopover {...args}>
        <MorphingPopoverTrigger className='rounded-md bg-primary px-4 py-2 text-primary-foreground'>
          Add note
        </MorphingPopoverTrigger>
        <MorphingPopoverContent>
          <div className='w-56 text-foreground'>
            <p className='text-sm'>Popover content morphs out of the trigger.</p>
          </div>
        </MorphingPopoverContent>
      </MorphingPopover>
    </div>
  ),
};

export const OpenByDefault: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <div className='flex h-48 items-center justify-center'>
      <MorphingPopover {...args}>
        <MorphingPopoverTrigger className='rounded-md bg-muted px-4 py-2 text-foreground'>
          Toggle
        </MorphingPopoverTrigger>
        <MorphingPopoverContent>
          <div className='w-56 text-sm text-foreground'>Starts open.</div>
        </MorphingPopoverContent>
      </MorphingPopover>
    </div>
  ),
};
