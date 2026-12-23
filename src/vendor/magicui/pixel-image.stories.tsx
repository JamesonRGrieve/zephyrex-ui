// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI PixelImage (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { PixelImage } from './pixel-image';

// An inline gradient keeps the story offline.
const SAMPLE =
  `data:image/svg+xml;utf8,${
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#7c3aed'/><stop offset='1' stop-color='#f59e0b'/></linearGradient></defs><rect width='400' height='400' fill='url(#g)'/></svg>",
  )}`;

const meta: Meta<typeof PixelImage> = {
  title: 'Magic UI/PixelImage',
  component: PixelImage,
  tags: ['autodocs'],
  argTypes: {
    grid: { control: 'select', options: ['6x4', '8x8', '8x3', '4x6', '3x8'] },
    grayscaleAnimation: { control: 'boolean' },
    pixelFadeInDuration: { control: { type: 'range', min: 100, max: 3000, step: 100 } },
    maxAnimationDelay: { control: { type: 'range', min: 0, max: 3000, step: 100 } },
    colorRevealDelay: { control: { type: 'range', min: 0, max: 4000, step: 100 } },
  },
  args: {
    src: SAMPLE,
    grid: '6x4',
    grayscaleAnimation: true,
    pixelFadeInDuration: 1000,
    maxAnimationDelay: 1200,
    colorRevealDelay: 1300,
  },
};
export default meta;

type Story = StoryObj<typeof PixelImage>;

export const Default: Story = {};

export const FineGrid: Story = { args: { grid: '8x8' } };

export const CustomGrid: Story = { args: { customGrid: { rows: 2, cols: 2 }, grayscaleAnimation: false } };
