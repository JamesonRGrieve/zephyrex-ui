// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Direction Aware Hover (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DirectionAwareHover } from './direction-aware-hover';
import { sampleImage } from './samples.fixture';

const meta: Meta<typeof DirectionAwareHover> = {
  title: 'Aceternity/DirectionAwareHover',
  component: DirectionAwareHover,
  tags: ['autodocs'],
  args: {
    imageUrl: sampleImage(2, 'Villa'),
    children: (
      <>
        <p className='text-xl font-bold'>In the mountains</p>
        <p className='text-sm font-normal'>$1299 / night</p>
      </>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof DirectionAwareHover>;

export const Default: Story = {};
