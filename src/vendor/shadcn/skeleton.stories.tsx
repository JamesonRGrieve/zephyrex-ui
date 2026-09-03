// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Skeleton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'shadcn/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Line: Story = { render: () => <Skeleton className='h-4 w-48' /> };

export const CardPlaceholder: Story = {
  render: () => (
    <div className='flex items-center gap-4'>
      <Skeleton className='h-12 w-12 rounded-full' />
      <div className='flex flex-col gap-2'>
        <Skeleton className='h-4 w-48' />
        <Skeleton className='h-4 w-32' />
      </div>
    </div>
  ),
};
