// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedThemeToggler (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedThemeToggler } from './animated-theme-toggler';

const meta: Meta<typeof AnimatedThemeToggler> = {
  title: 'Magic UI/AnimatedThemeToggler',
  component: AnimatedThemeToggler,
  tags: ['autodocs'],
  argTypes: {
    duration: { control: { type: 'range', min: 100, max: 1500, step: 50 } },
    variant: {
      control: 'select',
      options: ['circle', 'square', 'triangle', 'diamond', 'hexagon', 'rectangle', 'star'],
    },
    fromCenter: { control: 'boolean' },
    theme: { control: 'radio', options: ['light', 'dark'] },
  },
  args: { duration: 400, variant: 'circle', fromCenter: false },
};
export default meta;

type Story = StoryObj<typeof AnimatedThemeToggler>;

export const Default: Story = {
  render: (args) => (
    <AnimatedThemeToggler {...args} className='rounded-lg border border-border bg-muted p-2 text-foreground' />
  ),
};

export const StarWipe: Story = {
  args: { variant: 'star', duration: 800 },
  render: Default.render,
};

export const FromViewportCenter: Story = {
  args: { fromCenter: true },
  render: Default.render,
};
