// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TextMorph (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextMorph } from './text-morph';

const meta: Meta<typeof TextMorph> = {
  title: 'Motion Primitives/TextMorph',
  component: TextMorph,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    as: { control: 'text' },
    className: { control: 'text' },
    variants: { control: 'object' },
    transition: { control: 'object' },
    style: { control: 'object' },
  },
  args: { children: 'Morphing text' },
};
export default meta;

type Story = StoryObj<typeof TextMorph>;

export const Default: Story = {
  render: (args) => <TextMorph {...args} className='text-2xl font-semibold text-foreground' />,
};

export const Heading: Story = {
  args: { children: 'Zephyrex', as: 'h1' },
  render: (args) => <TextMorph {...args} className='text-4xl font-bold text-primary' />,
};
