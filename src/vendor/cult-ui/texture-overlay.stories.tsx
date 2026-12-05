// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI TextureOverlay (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextureOverlay } from './texture-overlay';

const TEXTURES = ['dots', 'grid', 'noise', 'crosshatch', 'diagonal', 'scatteredDots', 'halftone', 'triangular', 'chevron', 'paperGrain', 'horizontalLines', 'verticalLines', 'none'] as const;

const meta: Meta<typeof TextureOverlay> = {
  title: 'Cult UI/TextureOverlay',
  component: TextureOverlay,
  tags: ['autodocs'],
  argTypes: { texture: { control: 'select', options: TEXTURES } },
  args: { texture: 'dots' },
  decorators: [
    (Story) => (
      <div className='relative h-48 w-72 rounded-lg bg-amber-100'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof TextureOverlay>;

export const Dots: Story = {};
export const Grid: Story = { args: { texture: 'grid', opacity: 0.5 } };
export const Gallery: Story = {
  decorators: [],
  render: () => (
    <div className='grid grid-cols-4 gap-3'>
      {TEXTURES.map((texture) => (
        <div key={texture} className='relative h-24 rounded bg-amber-100 p-1 text-xs'>
          {texture}
          <TextureOverlay texture={texture} />
        </div>
      ))}
    </div>
  ),
};
