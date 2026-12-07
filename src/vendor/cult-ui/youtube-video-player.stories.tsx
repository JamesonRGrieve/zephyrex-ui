// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI YouTubePlayer (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { YouTubePlayer } from './youtube-video-player';

const meta: Meta<typeof YouTubePlayer> = {
  title: 'Cult UI/YouTubeVideoPlayer',
  component: YouTubePlayer,
  tags: ['autodocs'],
  args: { videoId: 'dQw4w9WgXcQ', title: 'Product walkthrough', className: 'w-[480px]' },
};
export default meta;
type Story = StoryObj<typeof YouTubePlayer>;

export const Default: Story = {};
export const FromUrl: Story = { args: { videoId: 'https://youtu.be/dQw4w9WgXcQ' } };
export const CustomThumbnail: Story = { args: { customThumbnail: 'https://placehold.co/640x360/png' } };
