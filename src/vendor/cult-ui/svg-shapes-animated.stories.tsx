// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI SvgShapesAnimated (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentType } from 'react';
import * as set from './svg-shapes-animated';

type Shape = ComponentType<{ className?: string; flip?: 'none' | 'vertical' | 'horizontal' | 'both' }>;
const shapes = Object.entries(set).filter(([name]) => name.endsWith('Svg')) as [string, Shape][];
const [, First] = shapes[0] as [string, Shape];

const meta: Meta<Shape> = {
  title: 'Cult UI/SvgShapesAnimated',
  component: First,
  tags: ['autodocs'],
  argTypes: { flip: { control: 'inline-radio', options: ['none', 'vertical', 'horizontal', 'both'] } },
};
export default meta;
type Story = StoryObj<Shape>;

export const Gallery: Story = {
  render: (args) => (
    <div className='grid grid-cols-3 gap-6 text-primary'>
      {shapes.map(([name, Shape]) => (
        <figure key={name} className='grid gap-1'>
          <Shape {...args} />
          <figcaption className='text-xs text-muted-foreground'>{name}</figcaption>
        </figure>
      ))}
    </div>
  ),
};

export const Mirrored: Story = { ...Gallery, args: { flip: 'both' } };
