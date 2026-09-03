// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives ScrollProgress (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollProgress } from './scroll-progress';

const meta: Meta<typeof ScrollProgress> = {
  title: 'Motion Primitives/ScrollProgress',
  component: ScrollProgress,
  tags: ['autodocs'],
  argTypes: {
    className: { control: 'text' },
    springOptions: { control: 'object' },
    containerRef: { control: false },
  },
  args: { className: 'bg-primary' },
};
export default meta;

type Story = StoryObj<typeof ScrollProgress>;

export const TopBar: Story = {
  render: (args) => (
    <div className='relative'>
      <ScrollProgress {...args} className='fixed left-0 top-0 z-50 bg-primary' />
      <p className='text-muted-foreground'>A progress bar tracks page scroll along the top edge.</p>
    </div>
  ),
};

export const Thick: Story = {
  args: { className: 'h-2 bg-secondary' },
  render: (args) => (
    <div className='relative'>
      <ScrollProgress {...args} />
      <p className='text-muted-foreground'>A thicker variant of the progress indicator.</p>
    </div>
  ),
};
