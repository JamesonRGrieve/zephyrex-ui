// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ImagesSlider (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ImagesSlider } from './images-slider';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof ImagesSlider> = { title: 'Aceternity/ImagesSlider', component: ImagesSlider, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ImagesSlider>;

export const Default: Story = {
  render: () => <ImagesSlider className='h-[30rem]' images={SAMPLE_IMAGES.slice(0, 3)}><p className='z-50 text-4xl font-bold text-white'>The hero slider</p></ImagesSlider>,
};
