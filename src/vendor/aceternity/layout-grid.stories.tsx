// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI LayoutGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LayoutGrid } from './layout-grid';
import { sampleImage } from './samples.fixture';

const meta: Meta<typeof LayoutGrid> = { title: 'Aceternity/LayoutGrid', component: LayoutGrid, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof LayoutGrid>;

export const Default: Story = {
  render: () => <div className='h-[40rem] w-full'><LayoutGrid cards={[0, 1, 2, 3].map((i) => ({ id: i + 1, content: <p className='text-white'>House {i + 1}</p>, className: i % 3 === 0 ? 'md:col-span-2' : 'col-span-1', thumbnail: sampleImage(i) }))} /></div>,
};
