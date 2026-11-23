// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI VideoText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { VideoText } from './video-text';

// A public-domain sample clip; the story needs network access to play it.
const SAMPLE = 'https://cdn.magicui.design/ocean-small.webm';

const meta: Meta<typeof VideoText> = {
  title: 'Magic UI/VideoText',
  component: VideoText,
  tags: ['autodocs'],
  argTypes: {
    fontSize: { control: { type: 'range', min: 5, max: 40, step: 1 } },
    fontWeight: { control: 'text' },
    fontFamily: { control: 'text' },
    autoPlay: { control: 'boolean' },
    loop: { control: 'boolean' },
    muted: { control: 'boolean' },
    preload: { control: 'radio', options: ['auto', 'metadata', 'none'] },
  },
  args: { src: SAMPLE, children: 'OCEAN', fontSize: 20, autoPlay: true, loop: true, muted: true, preload: 'auto' },
  decorators: [
    (Story) => (
      <div className='relative h-48 w-full overflow-hidden'>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof VideoText>;

export const Default: Story = {};

export const Serif: Story = { args: { fontFamily: 'serif', fontWeight: 400, children: 'Waves' } };
