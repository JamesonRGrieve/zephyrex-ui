// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TextEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextEffect } from './text-effect';

const meta: Meta<typeof TextEffect> = {
  title: 'Motion Primitives/TextEffect',
  component: TextEffect,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    per: { control: 'radio', options: ['word', 'char', 'line'] },
    preset: { control: 'select', options: ['blur', 'fade-in-blur', 'scale', 'fade', 'slide'] },
    as: { control: 'text' },
    delay: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
    speedReveal: { control: { type: 'range', min: 0.25, max: 4, step: 0.25 } },
    speedSegment: { control: { type: 'range', min: 0.25, max: 4, step: 0.25 } },
    trigger: { control: 'boolean' },
    className: { control: 'text' },
    segmentWrapperClassName: { control: 'text' },
  },
  args: {
    children: 'Animate text on reveal',
    per: 'word',
    preset: 'fade-in-blur',
    trigger: true,
  },
};
export default meta;

type Story = StoryObj<typeof TextEffect>;

export const PerWord: Story = {
  render: (args) => <TextEffect {...args} className='text-2xl font-semibold text-foreground' />,
};

export const PerCharacter: Story = {
  args: { per: 'char', preset: 'blur', children: 'Zephyrex UI' },
  render: (args) => <TextEffect {...args} className='text-3xl font-bold text-primary' />,
};
