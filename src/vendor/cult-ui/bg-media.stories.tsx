// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI BackgroundMedia (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundMedia } from './bg-media';

const meta: Meta<typeof BackgroundMedia> = {
  title: 'Cult UI/BackgroundMedia',
  component: BackgroundMedia,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['none', 'light', 'dark'] },
    type: { control: 'radio', options: ['image', 'video'] },
  },
  args: { src: 'https://placehold.co/1600x900/png', alt: 'Hero background' },
};
export default meta;
type Story = StoryObj<typeof BackgroundMedia>;

export const LightImage: Story = {};
export const DarkImage: Story = { args: { variant: 'dark' } };
export const Video: Story = {
  args: { type: 'video', variant: 'none', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4' },
};
