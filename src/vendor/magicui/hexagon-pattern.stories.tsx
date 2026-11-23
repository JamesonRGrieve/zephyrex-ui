// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI HexagonPattern (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HexagonPattern } from './hexagon-pattern';

const meta: Meta<typeof HexagonPattern> = {
  title: 'Magic UI/HexagonPattern',
  component: HexagonPattern,
  tags: ['autodocs'],
  argTypes: {
    radius: { control: { type: 'range', min: 10, max: 100, step: 2 } },
    gap: { control: { type: 'range', min: 0, max: 20, step: 1 } },
    direction: { control: 'radio', options: ['horizontal', 'vertical'] },
    strokeDasharray: { control: 'text' },
    x: { control: { type: 'number' } },
    y: { control: { type: 'number' } },
  },
  args: { radius: 40, gap: 0, direction: 'horizontal', strokeDasharray: '0', x: -1, y: -1 },
};
export default meta;

type Story = StoryObj<typeof HexagonPattern>;

export const Default: Story = {
  render: (args) => (
    <div className='relative h-64 w-full overflow-hidden rounded-xl bg-background'>
      <HexagonPattern {...args} className='text-primary/30' />
    </div>
  ),
};

export const Dashed: Story = {
  args: { strokeDasharray: '4 2', radius: 30 },
  render: Default.render,
};

export const HighlightedCells: Story = {
  args: {
    hexagons: [
      [1, 1],
      [2, 2],
      [3, 1],
    ],
  },
  render: Default.render,
};
