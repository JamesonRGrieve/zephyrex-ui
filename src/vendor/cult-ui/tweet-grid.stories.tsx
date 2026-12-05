// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI TweetGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TweetGrid } from './tweet-grid';

const meta: Meta<typeof TweetGrid> = {
  title: 'Cult UI/TweetGrid',
  component: TweetGrid,
  tags: ['autodocs'],
  argTypes: {
    columns: { control: 'select', options: [1, 2, 3, 4, 5] },
    spacing: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
  args: { tweets: ['1001', '1002', '1003', '1004', '1005', '1006'] },
};
export default meta;
type Story = StoryObj<typeof TweetGrid>;

export const Default: Story = {};
export const TwoColumnsTight: Story = { args: { columns: 2, spacing: 'sm' } };
