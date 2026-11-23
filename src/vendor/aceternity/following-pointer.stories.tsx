// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI FollowingPointer (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FollowerPointerCard } from './following-pointer';

const meta: Meta<typeof FollowerPointerCard> = {
  title: 'Aceternity/FollowingPointer',
  component: FollowerPointerCard,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof FollowerPointerCard>;

export const Default: Story = {
  render: () => (
    <FollowerPointerCard title='Jordan Lee'>
      <div className='h-64 w-80 rounded-2xl border bg-card p-6 text-card-foreground'>Move the pointer over the card.</div>
    </FollowerPointerCard>
  ),
};
