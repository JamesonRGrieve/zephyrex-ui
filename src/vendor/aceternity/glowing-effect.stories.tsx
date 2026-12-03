// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Glowing Effect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GlowingEffect } from './glowing-effect';

const meta: Meta<typeof GlowingEffect> = {
  title: 'Aceternity/GlowingEffect',
  component: GlowingEffect,
  tags: ['autodocs'],
  args: { spread: 40, glow: true, disabled: false, proximity: 64, inactiveZone: 0.01 },
  render: (args) => (
    <div className='relative h-60 w-80 rounded-2xl border p-2'>
      <GlowingEffect {...args} />
      <div className='relative flex h-full items-center justify-center rounded-xl border p-6'>Move the pointer near the edge</div>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof GlowingEffect>;

export const Default: Story = {};
export const White: Story = { args: { variant: 'white' } };
export const Disabled: Story = { args: { disabled: true } };
