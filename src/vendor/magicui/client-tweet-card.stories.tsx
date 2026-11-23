// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ClientTweetCard (MIT), unmodified.
// It fetches from the react-tweet API, so these stories need network access.
import type { Meta, StoryObj } from '@storybook/react';
import { ClientTweetCard } from './client-tweet-card';

const meta: Meta<typeof ClientTweetCard> = {
  title: 'Magic UI/ClientTweetCard',
  component: ClientTweetCard,
  tags: ['autodocs'],
  argTypes: { id: { control: 'text' } },
  args: { id: '1668408059125702661', className: 'max-w-lg' },
};
export default meta;

type Story = StoryObj<typeof ClientTweetCard>;

export const Default: Story = {};

export const Missing: Story = { args: { id: '0' } };
