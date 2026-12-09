// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI SVG bands (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentType } from 'react';
import * as bands from './svg-bands';

const shapes = Object.entries(bands).filter(([name]) => name.endsWith('Svg')) as [string, ComponentType<{ className?: string }>][];

const meta: Meta<typeof bands.BandShape> = {
  title: 'Cult UI/SvgBands',
  component: bands.BandShape,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof bands.BandShape>;

export const Gallery: Story = {
  render: () => (
    <div className='grid gap-6 text-primary'>
      {shapes.map(([name, Shape]) => (
        <figure key={name} className='grid gap-1'>
          <Shape />
          <figcaption className='text-xs text-muted-foreground'>{name}</figcaption>
        </figure>
      ))}
    </div>
  ),
};

export const CustomBand: Story = {
  args: {
    path: bands.castleWallBandPath(6),
    viewBox: '0 0 2400 180',
    flip: 'vertical',
    title: 'Six-tooth battlement, flipped',
    className: 'text-primary',
  },
};
