// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI GridPattern (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GridPattern } from './grid-pattern';

const meta: Meta<typeof GridPattern> = {
  title: 'Magic UI/GridPattern',
  component: GridPattern,
  tags: ['autodocs'],
  argTypes: {
    width: { control: { type: 'range', min: 10, max: 100, step: 1 } },
    height: { control: { type: 'range', min: 10, max: 100, step: 1 } },
    x: { control: { type: 'number' } },
    y: { control: { type: 'number' } },
    strokeDasharray: { control: 'text' },
  },
  args: { width: 40, height: 40, x: -1, y: -1, strokeDasharray: '0' },
};
export default meta;

type Story = StoryObj<typeof GridPattern>;

export const Default: Story = {
  render: (args) => (
    <div className='relative h-64 w-full overflow-hidden rounded-xl bg-background'>
      <GridPattern {...args} className='text-primary/30' />
    </div>
  ),
};

export const Dashed: Story = {
  args: { strokeDasharray: '4 2' },
  render: Default.render,
};

export const HighlightedSquares: Story = {
  args: {
    squares: [
      [1, 1],
      [3, 2],
      [5, 4],
    ],
  },
  render: Default.render,
};
