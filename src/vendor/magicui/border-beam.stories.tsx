// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI BorderBeam (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BorderBeam } from './border-beam';

const meta: Meta<typeof BorderBeam> = {
  title: 'Magic UI/BorderBeam',
  component: BorderBeam,
  tags: ['autodocs'],
  argTypes: {
    size: { control: { type: 'range', min: 20, max: 300, step: 5 } },
    duration: { control: { type: 'range', min: 1, max: 20, step: 1 } },
    delay: { control: { type: 'range', min: 0, max: 10, step: 0.5 } },
    borderWidth: { control: { type: 'range', min: 1, max: 6, step: 1 } },
    initialOffset: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    reverse: { control: 'boolean' },
    colorFrom: { control: 'color' },
    colorTo: { control: 'color' },
  },
  args: {
    size: 50,
    duration: 6,
    delay: 0,
    borderWidth: 1,
    initialOffset: 0,
    reverse: false,
    colorFrom: '#ffaa40',
    colorTo: '#9c40ff',
  },
};
export default meta;

type Story = StoryObj<typeof BorderBeam>;

export const OnACard: Story = {
  render: (args) => (
    <div className='relative h-40 w-72 overflow-hidden rounded-xl border border-border bg-muted'>
      <BorderBeam {...args} />
    </div>
  ),
};

export const Reverse: Story = {
  args: { reverse: true, colorFrom: '#22d3ee', colorTo: '#6d28d9' },
  render: OnACard.render,
};

export const ThickAndFast: Story = {
  args: { borderWidth: 3, duration: 3, size: 120 },
  render: OnACard.render,
};
