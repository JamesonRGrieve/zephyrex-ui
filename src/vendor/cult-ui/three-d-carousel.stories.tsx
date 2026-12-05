// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI ThreeDPhotoCarousel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ThreeDPhotoCarousel from './three-d-carousel';

const meta: Meta<typeof ThreeDPhotoCarousel> = {
  title: 'Cult UI/ThreeDPhotoCarousel',
  component: ThreeDPhotoCarousel,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof ThreeDPhotoCarousel>;

export const Default: Story = {};
