// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI PerspectiveGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { PerspectiveGrid } from './perspective-grid';

const meta: Meta<typeof PerspectiveGrid> = {
  title: 'Vengeance UI/PerspectiveGrid',
  component: PerspectiveGrid,
  tags: ['autodocs'],
  argTypes: {
    gridSize: { control: { type: 'range', min: 4, max: 60, step: 1 } },
    fadeRadius: { control: { type: 'range', min: 30, max: 100, step: 5 } },
    showOverlay: { control: 'boolean' },
  },
  args: { gridSize: 40, fadeRadius: 80, showOverlay: true },
  decorators: [(Story) => <div className='h-[480px] w-full'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof PerspectiveGrid>;

export const Default: Story = {};

export const Coarse: Story = { args: { gridSize: 12, showOverlay: false } };
