// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedShinyText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedShinyText } from './animated-shiny-text';

const meta: Meta<typeof AnimatedShinyText> = {
  title: 'Magic UI/AnimatedShinyText',
  component: AnimatedShinyText,
  tags: ['autodocs'],
  argTypes: {
    shimmerWidth: { control: { type: 'range', min: 20, max: 400, step: 10 } },
    children: { control: 'text' },
  },
  args: { shimmerWidth: 100, children: '✨ Introducing zephyrex UI' },
};
export default meta;

type Story = StoryObj<typeof AnimatedShinyText>;

export const Default: Story = {
  render: (args) => (
    <div className='rounded-full border border-border bg-muted px-4 py-1.5'>
      <AnimatedShinyText {...args} />
    </div>
  ),
};

export const WideShimmer: Story = {
  args: { shimmerWidth: 260, children: 'Wider highlight sweep' },
  render: Default.render,
};
