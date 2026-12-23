// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy MediaBetweenText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import MediaBetweenText from './media-between-text';

// An inline gradient keeps the story offline.
const IMAGE =
  `data:image/svg+xml;utf8,${
  encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='200' height='120'><rect width='200' height='120' fill='#7c3aed'/></svg>")}`;

const meta: Meta<typeof MediaBetweenText> = {
  title: 'Fancy/MediaBetweenText',
  component: MediaBetweenText,
  tags: ['autodocs'],
  argTypes: { triggerType: { control: 'radio', options: ['hover', 'inView'] } },
  args: {
    firstText: 'Hover',
    secondText: 'here',
    mediaUrl: IMAGE,
    mediaType: 'image',
    triggerType: 'hover',
    className: 'flex items-center gap-2 text-4xl font-semibold text-foreground',
    mediaContainerClassName: 'h-16 overflow-hidden rounded-lg',
  },
};
export default meta;
type Story = StoryObj<typeof MediaBetweenText>;

export const OnHover: Story = {};
export const InView: Story = { args: { triggerType: 'inView' } };
