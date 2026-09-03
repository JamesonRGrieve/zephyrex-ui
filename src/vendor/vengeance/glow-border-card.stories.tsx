// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI GlowBorderCard (MIT), unmodified.
// The rotating conic glow uses a `.glow-conic` keyframe from Vengeance's global
// stylesheet (not vendored); the card and its content render regardless.
import type { Meta, StoryObj } from '@storybook/react';
import { GlowBorderCard } from './glow-border-card';

const meta: Meta<typeof GlowBorderCard> = {
  title: 'Vengeance UI/GlowBorderCard',
  component: GlowBorderCard,
  tags: ['autodocs'],
  argTypes: {
    colorPreset: { control: 'select', options: ['nature', 'ocean', 'sunset', 'aurora', 'custom'] },
    width: { control: 'text' },
    aspectRatio: { control: 'text' },
    animationDuration: { control: { type: 'range', min: 1, max: 10, step: 1 } },
    paused: { control: 'boolean' },
  },
  args: { colorPreset: 'aurora', width: '320px', aspectRatio: '1', animationDuration: 4, paused: false },
};
export default meta;

type Story = StoryObj<typeof GlowBorderCard>;

export const Aurora: Story = {
  render: (args) => (
    <div className='p-12'>
      <GlowBorderCard {...args}>
        <span className='text-xl font-semibold text-foreground'>Glow</span>
      </GlowBorderCard>
    </div>
  ),
};

export const Ocean: Story = {
  args: { colorPreset: 'ocean' },
  render: Aurora.render,
};

export const Paused: Story = {
  args: { paused: true },
  render: Aurora.render,
};
