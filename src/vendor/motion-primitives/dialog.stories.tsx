// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Dialog (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

const meta: Meta<typeof Dialog> = {
  title: 'Motion Primitives/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  argTypes: {
    defaultOpen: { control: 'boolean' },
    open: { control: 'boolean' },
    variants: { control: 'object' },
    transition: { control: 'object' },
    onOpenChange: { action: 'openChange' },
  },
  args: { defaultOpen: false },
};
export default meta;

type Story = StoryObj<typeof Dialog>;

export const Basic: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger className='bg-primary px-4 py-2 text-primary-foreground'>Open dialog</DialogTrigger>
      <DialogContent className='w-80 bg-card p-6 text-foreground'>
        <DialogHeader>
          <DialogTitle>Confirm action</DialogTitle>
          <DialogDescription>This is a portalled, animated dialog.</DialogDescription>
        </DialogHeader>
        <DialogClose />
      </DialogContent>
    </Dialog>
  ),
};

export const OpenByDefault: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger className='bg-muted px-4 py-2 text-foreground'>Reopen</DialogTrigger>
      <DialogContent className='w-80 bg-card p-6 text-foreground'>
        <DialogHeader>
          <DialogTitle>Welcome</DialogTitle>
          <DialogDescription>Rendered open on first paint.</DialogDescription>
        </DialogHeader>
        <DialogClose />
      </DialogContent>
    </Dialog>
  ),
};
