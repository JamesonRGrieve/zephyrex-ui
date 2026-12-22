// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI PixelatedImageTrail (MIT), unmodified.
// Upstream's default images point at its own site's /trail-images/, so the stories pass their own.
import type { Meta, StoryObj } from '@storybook/react';
import { PixelatedImageTrail } from './pixelated-image-trail';

const tile = (hue: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><rect width="220" height="220" fill="hsl(${hue} 70% 55%)"/></svg>`,
  )}`;

const meta: Meta<typeof PixelatedImageTrail> = {
  title: 'Vengeance UI/PixelatedImageTrail',
  component: PixelatedImageTrail,
  tags: ['autodocs'],
  argTypes: {
    slices: { control: { type: 'range', min: 1, max: 12, step: 1 } },
    spawnThreshold: { control: { type: 'range', min: 8, max: 120, step: 4 } },
    smoothing: { control: { type: 'range', min: 0.05, max: 1, step: 0.05 } },
    imageSize: { control: { type: 'range', min: 60, max: 320, step: 10 } },
  },
  args: { images: [tile(260), tile(200), tile(330), tile(40)], slices: 5, spawnThreshold: 32, smoothing: 0.32, imageSize: 220 },
  decorators: [
    (Story) => (
      <div className='relative flex h-[480px] w-full items-center justify-center overflow-hidden rounded-xl border'>
        <span className='text-muted-foreground'>Move the pointer here</span>
        {Story()}
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof PixelatedImageTrail>;

export const Default: Story = {};

export const FineSlices: Story = { args: { slices: 10, imageSize: 160 } };
