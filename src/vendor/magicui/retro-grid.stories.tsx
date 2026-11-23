// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI RetroGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { RetroGrid } from './retro-grid';

const meta: Meta<typeof RetroGrid> = {
  title: 'Magic UI/RetroGrid',
  component: RetroGrid,
  tags: ['autodocs'],
  argTypes: {
    angle: { control: { type: 'range', min: 1, max: 89, step: 1 } },
    cellSize: { control: { type: 'range', min: 10, max: 150, step: 5 } },
    opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    lightLineColor: { control: 'color' },
    darkLineColor: { control: 'color' },
  },
  args: { angle: 65, cellSize: 60, opacity: 0.5, lightLineColor: 'gray', darkLineColor: 'gray' },
  decorators: [
    (Story) => (
      <div className='relative flex h-96 w-full items-center justify-center overflow-hidden rounded-lg border bg-background'>
        <span className='z-10 text-5xl font-bold text-foreground'>Retro Grid</span>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof RetroGrid>;

export const Default: Story = {};

export const Brand: Story = { args: { lightLineColor: '#7c3aed', darkLineColor: '#a78bfa', opacity: 0.8 } };

export const Flat: Story = { args: { angle: 30, cellSize: 30 } };
