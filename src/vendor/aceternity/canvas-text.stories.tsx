// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Canvas Text (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CanvasText as AceternityCanvasText } from './canvas-text';

// Upstream's default `colors` is rebuilt each render and loops its colour effect,
// so every story passes a stable array.
const COLORS = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9'];

const meta: Meta<typeof AceternityCanvasText> = {
  title: 'Aceternity/CanvasText',
  component: AceternityCanvasText,
  tags: ['autodocs'],
  args: { text: 'zephyrex', className: 'text-6xl font-bold', colors: COLORS },
  render: (args) => (
    <h2 className='text-6xl font-bold'>
      Build with <AceternityCanvasText {...args} />
    </h2>
  ),
};
export default meta;
type Story = StoryObj<typeof AceternityCanvasText>;

export const Default: Story = {};
export const Custom: Story = { args: { colors: ['#22d3ee', '#a855f7', '#f43f5e'], lineGap: 6, curveIntensity: 40, animationDuration: 10 } };
