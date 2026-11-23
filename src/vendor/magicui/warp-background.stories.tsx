// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI WarpBackground (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { WarpBackground } from './warp-background';

const meta: Meta<typeof WarpBackground> = {
  title: 'Magic UI/WarpBackground',
  component: WarpBackground,
  tags: ['autodocs'],
  argTypes: {
    perspective: { control: { type: 'range', min: 50, max: 400, step: 10 } },
    beamsPerSide: { control: { type: 'range', min: 1, max: 10, step: 1 } },
    beamSize: { control: { type: 'range', min: 1, max: 20, step: 1 } },
    beamDuration: { control: { type: 'range', min: 1, max: 10, step: 0.5 } },
    beamDelayMin: { control: { type: 'range', min: 0, max: 5, step: 0.5 } },
    beamDelayMax: { control: { type: 'range', min: 0, max: 10, step: 0.5 } },
    gridColor: { control: 'color' },
  },
  args: { perspective: 100, beamsPerSide: 3, beamSize: 5, beamDuration: 3, beamDelayMin: 0, beamDelayMax: 3 },
  render: (args) => (
    <WarpBackground {...args}>
      <div className='w-72 rounded-lg border bg-card p-6 text-card-foreground'>
        <h3 className='text-lg font-semibold'>Warp speed</h3>
        <p className='text-sm text-muted-foreground'>Content sits above the moving grid.</p>
      </div>
    </WarpBackground>
  ),
};
export default meta;

type Story = StoryObj<typeof WarpBackground>;

export const Default: Story = {};

export const Dense: Story = { args: { beamsPerSide: 8, beamSize: 3 } };
