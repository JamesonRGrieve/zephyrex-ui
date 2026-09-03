// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Watermelon UI ResilientImage (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ResilientImage } from './resilient-image';

const meta: Meta<typeof ResilientImage> = {
  title: 'Watermelon UI/ResilientImage',
  component: ResilientImage,
  tags: ['autodocs'],
  argTypes: {
    retryOnError: { control: 'boolean' },
    fallbackSrc: { control: 'text' },
  },
  args: {
    src: 'https://picsum.photos/seed/watermelon/320/200',
    alt: 'A resilient image',
    retryOnError: true,
    width: 320,
    height: 200,
  },
};
export default meta;

type Story = StoryObj<typeof ResilientImage>;

export const Loads: Story = {};

export const FallsBackWhenBroken: Story = {
  args: {
    src: 'https://invalid.example/does-not-exist.png',
    fallback: (
      <div className='flex h-[200px] w-[320px] items-center justify-center rounded-lg bg-muted text-muted-foreground'>
        image unavailable
      </div>
    ),
  },
};
