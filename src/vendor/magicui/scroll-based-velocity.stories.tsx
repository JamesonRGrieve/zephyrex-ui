// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ScrollBasedVelocity (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollVelocityContainer, ScrollVelocityRow } from './scroll-based-velocity';

const meta: Meta<typeof ScrollVelocityRow> = {
  title: 'Magic UI/ScrollVelocity',
  component: ScrollVelocityRow,
  tags: ['autodocs'],
  argTypes: {
    baseVelocity: { control: { type: 'range', min: 0, max: 30, step: 1 } },
    direction: { control: 'radio', options: [1, -1] },
    scrollReactivity: { control: 'boolean' },
  },
  args: { baseVelocity: 5, direction: 1, scrollReactivity: true },
};
export default meta;

type Story = StoryObj<typeof ScrollVelocityRow>;

export const SingleRow: Story = {
  render: (args) => (
    <ScrollVelocityRow {...args} className='text-4xl font-bold text-foreground'>
      <span className='px-4'>Zephyrex UI ·</span>
    </ScrollVelocityRow>
  ),
};

export const SharedContainer: Story = {
  render: (args) => (
    <ScrollVelocityContainer className='text-3xl font-bold text-foreground'>
      <ScrollVelocityRow {...args}>
        <span className='px-4'>Forwards ·</span>
      </ScrollVelocityRow>
      <ScrollVelocityRow {...args} direction={-1}>
        <span className='px-4'>Backwards ·</span>
      </ScrollVelocityRow>
    </ScrollVelocityContainer>
  ),
};
