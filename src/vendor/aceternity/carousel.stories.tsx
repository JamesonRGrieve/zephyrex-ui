// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Carousel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import Carousel from './carousel';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof Carousel> = { title: 'Aceternity/Carousel', component: Carousel, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Carousel>;

export const Default: Story = {
  render: () => <div className='relative h-[40rem] w-full overflow-hidden py-10'><Carousel slides={SAMPLE_IMAGES.slice(0, 4).map((src, i) => ({ title: `Slide ${i + 1}`, button: 'Explore', src }))} /></div>,
};
