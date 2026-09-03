// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives GlowEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GlowEffect } from './glow-effect';

const meta: Meta<typeof GlowEffect> = {
  title: 'Motion Primitives/GlowEffect',
  component: GlowEffect,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['rotate', 'pulse', 'breathe', 'colorShift', 'flowHorizontal', 'static'],
    },
    blur: {
      control: 'select',
      options: ['none', 'softest', 'soft', 'medium', 'strong', 'stronger', 'strongest'],
    },
    scale: { control: { type: 'range', min: 0.5, max: 1.5, step: 0.1 } },
    duration: { control: { type: 'range', min: 1, max: 10, step: 1 } },
    colors: { control: 'object' },
    className: { control: 'text' },
    style: { control: 'object' },
    transition: { control: 'object' },
  },
  args: {
    mode: 'rotate',
    blur: 'medium',
    scale: 1,
    duration: 5,
    colors: ['#7c3aed', '#a855f7', '#c084fc', '#7c3aed'],
  },
};
export default meta;

type Story = StoryObj<typeof GlowEffect>;

export const BehindCard: Story = {
  render: (args) => (
    <div className='relative flex h-40 w-64 items-center justify-center'>
      <GlowEffect {...args} />
      <div className='relative rounded-lg bg-card px-6 py-4 text-foreground'>Glowing card</div>
    </div>
  ),
};

export const Pulse: Story = {
  args: { mode: 'pulse', blur: 'strong' },
  render: (args) => (
    <div className='relative flex h-40 w-64 items-center justify-center'>
      <GlowEffect {...args} />
      <div className='relative rounded-full bg-primary px-6 py-3 text-primary-foreground'>Pulsing</div>
    </div>
  ),
};
