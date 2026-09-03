// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Cursor (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Cursor } from './cursor';

const meta: Meta<typeof Cursor> = {
  title: 'Motion Primitives/Cursor',
  component: Cursor,
  tags: ['autodocs'],
  argTypes: {
    attachToParent: { control: 'boolean' },
    className: { control: 'text' },
    springConfig: { control: 'object' },
    variants: { control: 'object' },
    transition: { control: 'object' },
    onPositionChange: { action: 'positionChange' },
  },
  args: { attachToParent: true },
};
export default meta;

type Story = StoryObj<typeof Cursor>;

export const Dot: Story = {
  render: (args) => (
    <div className='relative flex h-48 w-full items-center justify-center rounded-lg border border-border bg-muted text-foreground'>
      Move the pointer here
      <Cursor {...args}>
        <div className='h-4 w-4 rounded-full bg-primary' />
      </Cursor>
    </div>
  ),
};

export const Labelled: Story = {
  render: (args) => (
    <div className='relative flex h-48 w-full items-center justify-center rounded-lg border border-border bg-card text-foreground'>
      Custom labelled cursor
      <Cursor {...args}>
        <span className='rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground'>drag</span>
      </Cursor>
    </div>
  ),
};
