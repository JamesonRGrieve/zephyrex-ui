// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives SpinningText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SpinningText } from './spinning-text';

const meta: Meta<typeof SpinningText> = {
  title: 'Motion Primitives/SpinningText',
  component: SpinningText,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    duration: { control: { type: 'range', min: 2, max: 30, step: 1 } },
    radius: { control: { type: 'range', min: 2, max: 12, step: 1 } },
    fontSize: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    reverse: { control: 'boolean' },
    transition: { control: 'object' },
    variants: { control: 'object' },
  },
  args: { children: 'circular motion text • ', duration: 10, radius: 5, fontSize: 1, reverse: false },
};
export default meta;

type Story = StoryObj<typeof SpinningText>;

export const Badge: Story = {
  render: (args) => (
    <div className='flex h-52 items-center justify-center text-foreground'>
      <SpinningText {...args} />
    </div>
  ),
};

export const Reversed: Story = {
  args: { reverse: true, children: 'zephyrex ui • zephyrex ui • ' },
  render: (args) => (
    <div className='flex h-52 items-center justify-center text-primary'>
      <SpinningText {...args} />
    </div>
  ),
};
