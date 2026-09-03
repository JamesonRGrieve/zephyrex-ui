// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives InView (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InView } from './in-view';

const meta: Meta<typeof InView> = {
  title: 'Motion Primitives/InView',
  component: InView,
  tags: ['autodocs'],
  argTypes: {
    as: { control: 'text' },
    once: { control: 'boolean' },
    variants: { control: 'object' },
    transition: { control: 'object' },
    viewOptions: { control: 'object' },
  },
  args: { once: false },
};
export default meta;

type Story = StoryObj<typeof InView>;

export const RevealOnScroll: Story = {
  render: (args) => (
    <div className='space-y-4'>
      <p className='text-muted-foreground'>Scroll this element into view to reveal it.</p>
      <InView {...args}>
        <div className='rounded-lg border border-border bg-card p-8 text-foreground'>I fade in when visible.</div>
      </InView>
    </div>
  ),
};

export const CustomVariants: Story = {
  args: {
    variants: {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0 },
    },
    transition: { duration: 0.6 },
  },
  render: (args) => (
    <InView {...args}>
      <div className='rounded-lg bg-primary p-8 text-primary-foreground'>Slides up into view.</div>
    </InView>
  ),
};
