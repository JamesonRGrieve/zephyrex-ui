// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Image Generation Loader (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ImageGenerationLoader } from './image-generation-loader';

const meta: Meta<typeof ImageGenerationLoader> = {
  title: 'Aceternity/ImageGenerationLoader',
  component: ImageGenerationLoader,
  tags: ['autodocs'],
  render: (args) => (
    <div className='relative h-[400px] w-[400px] overflow-hidden rounded-2xl bg-neutral-950'>
      <ImageGenerationLoader {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof ImageGenerationLoader>;

export const Shimmer: Story = {};
export const WithText: Story = { args: { text: 'Generating', colors: ['#6366f1', '#f472b6'] } };
export const Wave: Story = { args: { effect: 'wave', waveAmplitude: 24, easing: 'linear', duration: 2500 } };
