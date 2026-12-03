// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Parallax Hero Images (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { sampleImage } from './samples.fixture';
import { ParallaxHeroImages } from './parallax-hero-images';

const images = Array.from({ length: 8 }, (_, index) => sampleImage(index, `Shot ${index + 1}`));

const meta: Meta<typeof ParallaxHeroImages> = {
  title: 'Aceternity/ParallaxHeroImages',
  component: ParallaxHeroImages,
  tags: ['autodocs'],
  args: { images },
  render: (args) => (
    <div className='relative h-[600px] w-full overflow-hidden'>
      <ParallaxHeroImages {...args} />
      <h1 className='relative z-20 pt-60 text-center text-5xl font-bold'>Move your mouse</h1>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof ParallaxHeroImages>;

export const Default: Story = {};
export const EdgeFocus: Story = { args: { variant: 'edge-focus' } };
