// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI HeroVideoDialog (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HeroVideoDialog } from './hero-video-dialog';

const meta: Meta<typeof HeroVideoDialog> = {
  title: 'Magic UI/HeroVideoDialog',
  component: HeroVideoDialog,
  tags: ['autodocs'],
  argTypes: {
    animationStyle: {
      control: 'select',
      options: [
        'from-bottom',
        'from-center',
        'from-top',
        'from-left',
        'from-right',
        'fade',
        'top-in-bottom-out',
        'left-in-right-out',
      ],
    },
    videoSrc: { control: 'text' },
    thumbnailSrc: { control: 'text' },
    thumbnailAlt: { control: 'text' },
  },
  args: {
    animationStyle: 'from-center',
    videoSrc: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnailSrc: 'https://placehold.co/1920x1080/6d28d9/ffffff?text=Watch',
    thumbnailAlt: 'Product demo',
  },
};
export default meta;

type Story = StoryObj<typeof HeroVideoDialog>;

export const Default: Story = {
  render: (args) => (
    <div className='w-full max-w-3xl'>
      <HeroVideoDialog {...args} />
    </div>
  ),
};

export const FromBottom: Story = {
  args: { animationStyle: 'from-bottom' },
  render: Default.render,
};
