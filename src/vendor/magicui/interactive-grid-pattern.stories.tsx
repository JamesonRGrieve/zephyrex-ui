// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI InteractiveGridPattern (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InteractiveGridPattern } from './interactive-grid-pattern';

const meta: Meta<typeof InteractiveGridPattern> = {
  title: 'Magic UI/InteractiveGridPattern',
  component: InteractiveGridPattern,
  tags: ['autodocs'],
  argTypes: {
    width: { control: { type: 'range', min: 20, max: 80, step: 2 } },
    height: { control: { type: 'range', min: 20, max: 80, step: 2 } },
    squares: { control: 'object' },
  },
  args: { width: 40, height: 40, squares: [12, 12] },
};
export default meta;

type Story = StoryObj<typeof InteractiveGridPattern>;

export const Default: Story = {
  render: (args) => (
    <div className='relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-background'>
      <InteractiveGridPattern {...args} className='[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]' />
    </div>
  ),
};

export const AccentSquares: Story = {
  args: { squares: [16, 16] },
  render: (args) => (
    <div className='relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-background'>
      <InteractiveGridPattern {...args} squaresClassName='hover:fill-primary/40' />
    </div>
  ),
};
