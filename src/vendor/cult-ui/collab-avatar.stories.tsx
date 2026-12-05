// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI CollabAvatar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CollabAvatar } from './collab-avatar';

const meta: Meta<typeof CollabAvatar> = {
  title: 'Cult UI/CollabAvatar',
  component: CollabAvatar,
  tags: ['autodocs'],
  argTypes: { color: { control: 'color' } },
  args: { name: 'Ada Lovelace', color: '#6366f1' },
};
export default meta;
type Story = StoryObj<typeof CollabAvatar>;

export const Default: Story = {};
export const Large: Story = { args: { size: 56, color: '#10b981' } };
export const Group: Story = {
  render: () => (
    <div className='flex -space-x-1'>
      <CollabAvatar name='Ada Lovelace' color='#6366f1' />
      <CollabAvatar name='Grace Hopper' color='#f59e0b' />
      <CollabAvatar name='Linus' color='#ef4444' />
    </div>
  ),
};
