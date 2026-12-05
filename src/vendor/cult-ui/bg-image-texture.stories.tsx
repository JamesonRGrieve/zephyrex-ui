// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI BackgroundImageTexture (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundImageTexture } from './bg-image-texture';

const meta: Meta<typeof BackgroundImageTexture> = {
  title: 'Cult UI/BackgroundImageTexture',
  component: BackgroundImageTexture,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['fabric-of-squares', 'grid-noise', 'inflicted', 'debut-light', 'groovepaper', 'none'] },
    opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
  },
  args: { className: 'h-48 w-80 rounded-lg border', children: <p className='p-4'>Textured panel</p> },
};
export default meta;
type Story = StoryObj<typeof BackgroundImageTexture>;

export const Default: Story = {};
export const GridNoise: Story = { args: { variant: 'grid-noise', opacity: 0.8 } };
export const NoTexture: Story = { args: { variant: 'none' } };
