// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI FlipText (MIT), unmodified.
// The flip keyframes live in Vengeance's own global stylesheet (not vendored),
// so here the component renders its (statically legible) split text.
import type { Meta, StoryObj } from '@storybook/react';
import { FlipText } from './flip-text';

const meta: Meta<typeof FlipText> = {
  title: 'Vengeance UI/FlipText',
  component: FlipText,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    duration: { control: { type: 'range', min: 0.5, max: 5, step: 0.1 } },
    delay: { control: { type: 'range', min: 0, max: 3, step: 0.1 } },
    loop: { control: 'boolean' },
    together: { control: 'boolean' },
    separator: { control: 'text' },
  },
  args: { children: 'Vengeance UI', duration: 2.2, delay: 0, loop: true, together: false, separator: ' ' },
};
export default meta;

type Story = StoryObj<typeof FlipText>;

export const Default: Story = {
  render: (args) => <FlipText {...args} className='text-4xl font-bold text-primary' />,
};

export const Together: Story = {
  args: { together: true },
  render: Default.render,
};
