// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI GlareHover (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GlareHover } from './glare-hover';

const meta: Meta<typeof GlareHover> = {
  title: 'Magic UI/GlareHover',
  component: GlareHover,
  tags: ['autodocs'],
  argTypes: {
    background: { control: 'color' },
    color: { control: 'color' },
    opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    angle: { control: { type: 'range', min: -180, max: 180, step: 5 } },
    size: { control: { type: 'range', min: 100, max: 500, step: 10 } },
    duration: { control: { type: 'range', min: 100, max: 2000, step: 50 } },
    playOnce: { control: 'boolean' },
    width: { control: 'text' },
    height: { control: 'text' },
  },
  args: {
    background: '#0a0a0a',
    color: '#ffffff',
    opacity: 0.5,
    angle: -45,
    size: 250,
    duration: 650,
    playOnce: false,
  },
};
export default meta;

type Story = StoryObj<typeof GlareHover>;

export const Card: Story = {
  render: (args) => (
    <GlareHover {...args} className='rounded-xl' width='320px' height='200px'>
      <span className='text-2xl font-bold text-white'>Hover me</span>
    </GlareHover>
  ),
};

export const PurpleGlare: Story = {
  args: { color: '#a78bfa', background: '#111827', opacity: 0.4 },
  render: Card.render,
};
