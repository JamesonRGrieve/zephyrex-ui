// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI DotPattern (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DotPattern } from './dot-pattern';

const meta: Meta<typeof DotPattern> = {
  title: 'Magic UI/DotPattern',
  component: DotPattern,
  tags: ['autodocs'],
  argTypes: {
    width: { control: { type: 'range', min: 8, max: 48, step: 1 } },
    height: { control: { type: 'range', min: 8, max: 48, step: 1 } },
    cr: { control: { type: 'range', min: 0.5, max: 4, step: 0.5 } },
    glow: { control: 'boolean' },
    x: { control: { type: 'number' } },
    y: { control: { type: 'number' } },
  },
  args: { width: 16, height: 16, cr: 1, glow: false },
};
export default meta;

type Story = StoryObj<typeof DotPattern>;

export const Default: Story = {
  render: (args) => (
    <div className='relative h-64 w-full overflow-hidden rounded-xl bg-background'>
      <DotPattern {...args} className='text-primary/40' />
    </div>
  ),
};

export const Glowing: Story = {
  args: { glow: true, width: 24, height: 24 },
  render: Default.render,
};
