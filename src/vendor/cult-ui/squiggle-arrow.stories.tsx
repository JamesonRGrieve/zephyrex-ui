// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI SquigglyArrow (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import SquigglyArrow from './squiggle-arrow';

const meta: Meta<typeof SquigglyArrow> = {
  title: 'Cult UI/SquigglyArrow',
  component: SquigglyArrow,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'radio', options: ['right', 'left', 'up', 'down'] },
    variant: { control: 'radio', options: ['wavy', 'bouncy', 'smooth'] },
  },
};
export default meta;
type Story = StoryObj<typeof SquigglyArrow>;

export const Wavy: Story = {};
export const BouncyLeft: Story = { args: { variant: 'bouncy', direction: 'left' } };
export const SmoothDown: Story = { args: { variant: 'smooth', direction: 'down', strokeWidth: 4, className: 'text-rose-500' } };
