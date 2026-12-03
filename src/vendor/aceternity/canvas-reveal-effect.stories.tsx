// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Canvas Reveal Effect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CanvasRevealEffect } from './canvas-reveal-effect';

const meta: Meta<typeof CanvasRevealEffect> = {
  title: 'Aceternity/CanvasRevealEffect',
  component: CanvasRevealEffect,
  tags: ['autodocs'],
  render: (args) => (
    <div className='relative h-[400px] w-[400px] overflow-hidden rounded-2xl'>
      <CanvasRevealEffect {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof CanvasRevealEffect>;

export const Default: Story = {};
export const MultiColour: Story = { args: { animationSpeed: 3, containerClassName: 'bg-black', colors: [[236, 72, 153], [232, 121, 249]], dotSize: 2 } };
export const NoGradient: Story = { args: { showGradient: false, containerClassName: 'bg-emerald-900', colors: [[16, 185, 129]] } };
