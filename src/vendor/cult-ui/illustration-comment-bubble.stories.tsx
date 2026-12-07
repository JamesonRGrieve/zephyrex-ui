// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI illustration comment bubble (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Code, CommentBubble, CommentBubbleDemo } from './illustration-comment-bubble';

const meta: Meta<typeof CommentBubble> = {
  title: 'Cult UI/IllustrationCommentBubble',
  component: CommentBubble,
  tags: ['autodocs'],
  argTypes: { color: { control: 'color' } },
  args: {
    user: 'Ada',
    color: '#7c3aed',
    deviceIcons: ['phone', 'compass'],
    children: (
      <>
        Rename <Code>getUser</Code> before release?
      </>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof CommentBubble>;

export const Default: Story = {};
export const NoDevices: Story = { args: { deviceIcons: [] } };
export const Demo: Story = { render: () => <CommentBubbleDemo /> };
