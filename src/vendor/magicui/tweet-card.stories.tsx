// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI tweet card parts (MIT), unmodified.
// TweetCard itself is an async server component, so the stories render the
// client parts it composes: MagicTweet, TweetSkeleton and TweetNotFound.
import type { Meta, StoryObj } from '@storybook/react';
import { MagicTweet, TweetNotFound, TweetSkeleton } from './tweet-card';
import { SAMPLE_TWEET } from './tweet.fixture';

const meta: Meta<typeof MagicTweet> = {
  title: 'Magic UI/TweetCard',
  component: MagicTweet,
  tags: ['autodocs'],
  args: { tweet: SAMPLE_TWEET },
};
export default meta;

type Story = StoryObj<typeof MagicTweet>;

export const Tweet: Story = {};

export const Loading: Story = { render: () => <TweetSkeleton className='max-w-lg' /> };

export const NotFound: Story = { render: () => <TweetNotFound className='max-w-lg' /> };
