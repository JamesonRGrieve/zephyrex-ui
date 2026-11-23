// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI NoiseTexture (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { NoiseTexture } from './noise-texture';

const meta: Meta<typeof NoiseTexture> = {
  title: 'Magic UI/NoiseTexture',
  component: NoiseTexture,
  tags: ['autodocs'],
  argTypes: {
    frequency: { control: { type: 'range', min: 0.05, max: 2, step: 0.05 } },
    octaves: { control: { type: 'range', min: 1, max: 10, step: 1 } },
    slope: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    noiseOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
  },
  args: { frequency: 0.4, octaves: 6, slope: 0.15, noiseOpacity: 0.6 },
  decorators: [
    (Story) => (
      <div className='relative flex h-64 w-full items-center justify-center overflow-hidden rounded-lg bg-primary'>
        <Story />
        <p className='z-10 text-xl font-semibold text-primary-foreground'>Grain over a surface</p>
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof NoiseTexture>;

export const Default: Story = {};

export const Coarse: Story = { args: { frequency: 0.1, octaves: 2 } };

export const Strong: Story = { args: { slope: 0.5, noiseOpacity: 1 } };
