// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI FamilyButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FamilyButton } from './family-button';

const meta: Meta<typeof FamilyButton> = {
  title: 'Cult UI/FamilyButton',
  component: FamilyButton,
  tags: ['autodocs'],
  args: {
    children: (
      <ul className='space-y-2 p-4 text-sm'>
        <li>New document</li>
        <li>New folder</li>
        <li>Upload</li>
      </ul>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof FamilyButton>;

export const Default: Story = {};
