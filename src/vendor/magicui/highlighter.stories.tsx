// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Highlighter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Highlighter } from './highlighter';

const meta: Meta<typeof Highlighter> = {
  title: 'Magic UI/Highlighter',
  component: Highlighter,
  tags: ['autodocs'],
  argTypes: {
    action: {
      control: 'select',
      options: ['highlight', 'underline', 'box', 'circle', 'strike-through', 'crossed-off', 'bracket'],
    },
    color: { control: 'color' },
    strokeWidth: { control: { type: 'range', min: 0.5, max: 6, step: 0.5 } },
    animationDuration: { control: { type: 'range', min: 100, max: 2000, step: 50 } },
    iterations: { control: { type: 'range', min: 1, max: 5, step: 1 } },
    padding: { control: { type: 'range', min: 0, max: 12, step: 1 } },
    multiline: { control: 'boolean' },
    isView: { control: 'boolean' },
  },
  args: {
    action: 'highlight',
    color: '#ffd1dc',
    strokeWidth: 1.5,
    animationDuration: 600,
    iterations: 2,
    padding: 2,
    multiline: true,
    isView: false,
  },
};
export default meta;

type Story = StoryObj<typeof Highlighter>;

export const Highlighted: Story = {
  render: (args) => (
    <p className='text-2xl text-foreground'>
      The most <Highlighter {...args}>important</Highlighter> words stand out.
    </p>
  ),
};

export const Underline: Story = {
  args: { action: 'underline', color: '#6d28d9' },
  render: Highlighted.render,
};
