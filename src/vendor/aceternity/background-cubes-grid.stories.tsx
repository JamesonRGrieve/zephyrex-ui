// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Background Cubes Grid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundCubesGrid } from './background-cubes-grid';

const meta: Meta<typeof BackgroundCubesGrid> = {
  title: 'Aceternity/BackgroundCubesGrid',
  component: BackgroundCubesGrid,
  tags: ['autodocs'],
  render: (args) => (
    <div className='relative h-[500px] w-full overflow-hidden'>
      <BackgroundCubesGrid {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof BackgroundCubesGrid>;

export const Isometric: Story = {};
export const IsometricDusk: Story = { args: { topColor: '#312e81', leftColor: '#1e1b4b', rightColor: '#17153b', glowColor: '#a855f7', glow: 0.9 } };
export const Perspective: Story = { args: { variant: 'perspective', tilt: 50, glow: 1.2 } };
