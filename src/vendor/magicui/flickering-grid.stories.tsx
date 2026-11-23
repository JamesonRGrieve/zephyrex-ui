// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI FlickeringGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FlickeringGrid } from './flickering-grid';

const meta: Meta<typeof FlickeringGrid> = {
  title: 'Magic UI/FlickeringGrid',
  component: FlickeringGrid,
  tags: ['autodocs'],
  argTypes: {
    squareSize: { control: { type: 'range', min: 1, max: 20, step: 1 } },
    gridGap: { control: { type: 'range', min: 1, max: 20, step: 1 } },
    flickerChance: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    maxOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    color: { control: 'color' },
    width: { control: { type: 'number' } },
    height: { control: { type: 'number' } },
  },
  args: { squareSize: 4, gridGap: 6, flickerChance: 0.3, maxOpacity: 0.3, color: 'rgb(0, 0, 0)' },
};
export default meta;

type Story = StoryObj<typeof FlickeringGrid>;

export const Default: Story = {
  render: (args) => (
    <div className='relative h-64 w-full overflow-hidden rounded-xl bg-background'>
      <FlickeringGrid {...args} color='#6d28d9' />
    </div>
  ),
};

export const Sparse: Story = {
  args: { squareSize: 6, gridGap: 12, flickerChance: 0.1 },
  render: Default.render,
};
