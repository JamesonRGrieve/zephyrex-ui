// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Vortex (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Vortex } from './vortex';

const meta: Meta<typeof Vortex> = {
  title: 'Aceternity/Vortex',
  component: Vortex,
  tags: ['autodocs'],
  args: {
    backgroundColor: 'black',
    className: 'flex h-full w-full flex-col items-center justify-center px-2 py-4 md:px-10',
    children: <h2 className='text-center text-2xl font-bold text-white md:text-6xl'>The hell is this?</h2>,
  },
  render: (args) => (
    <div className='mx-auto h-[30rem] w-[calc(100%-4rem)] overflow-hidden rounded-md'>
      <Vortex {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof Vortex>;

export const Default: Story = {};
export const Dense: Story = { args: { particleCount: 1200, baseHue: 120, rangeY: 800 } };
