// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI CollabToolbar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CollabToolbar } from './collab-toolbar';

const meta: Meta<typeof CollabToolbar> = {
  title: 'Cult UI/CollabToolbar',
  component: CollabToolbar,
  tags: ['autodocs'],
  args: {
    groups: [['chat', 'inbox'], ['toggle', 'layers', 'upload'], 'avatars', ['menu']],
    avatars: [{ name: 'Ada' }, { name: 'Grace' }, { name: 'Linus' }],
  },
};
export default meta;
type Story = StoryObj<typeof CollabToolbar>;

export const Default: Story = {};
export const IconsOnly: Story = { args: { groups: [['phone', 'compass', 'desktop', 'chrome']] } };
