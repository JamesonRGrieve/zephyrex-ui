// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BackgroundRippleEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundRippleEffect } from './background-ripple-effect';

const meta: Meta<typeof BackgroundRippleEffect> = {
  title: 'Aceternity/BackgroundRippleEffect',
  component: BackgroundRippleEffect,
  tags: ['autodocs'],
  
  decorators: [(Story) => <div className='relative flex h-80 w-full items-center justify-center overflow-hidden rounded-lg border bg-background text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof BackgroundRippleEffect>;

export const Default: Story = {
  render: () => (
    <BackgroundRippleEffect rows={6} cols={14} cellSize={48} />
  ),
};
