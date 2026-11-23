// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI GlyphMatrix (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GlyphMatrix } from './glyph-matrix';

const meta: Meta<typeof GlyphMatrix> = {
  title: 'Magic UI/GlyphMatrix',
  component: GlyphMatrix,
  tags: ['autodocs'],
  argTypes: {
    glyphs: { control: 'text' },
    cellSize: { control: { type: 'range', min: 8, max: 40, step: 1 } },
    mutationRate: { control: { type: 'range', min: 0, max: 0.5, step: 0.01 } },
    interval: { control: { type: 'range', min: 30, max: 500, step: 10 } },
    fadeBottom: { control: { type: 'range', min: 0, max: 1, step: 0.1 } },
    color: { control: 'color' },
  },
  args: { glyphs: '01·•+*/\\<>=', cellSize: 14, mutationRate: 0.04, interval: 90, fadeBottom: 0.6, color: '#6B7280' },
};
export default meta;

type Story = StoryObj<typeof GlyphMatrix>;

export const Default: Story = {
  render: (args) => (
    <div className='relative h-64 w-full overflow-hidden rounded-xl bg-background'>
      <GlyphMatrix {...args} color='#6d28d9' />
    </div>
  ),
};

export const BinaryRain: Story = {
  args: { glyphs: '01', cellSize: 18, mutationRate: 0.08 },
  render: Default.render,
};
