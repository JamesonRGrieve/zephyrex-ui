// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives AnimatedGroup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedGroup } from './animated-group';

const presets = [
  'fade',
  'slide',
  'scale',
  'blur',
  'blur-slide',
  'zoom',
  'flip',
  'bounce',
  'rotate',
  'swing',
] as const;

const meta: Meta<typeof AnimatedGroup> = {
  title: 'Motion Primitives/AnimatedGroup',
  component: AnimatedGroup,
  tags: ['autodocs'],
  argTypes: {
    preset: { control: 'select', options: presets },
    as: { control: 'text' },
    asChild: { control: 'text' },
    className: { control: 'text' },
    variants: { control: 'object' },
  },
  args: {
    preset: 'blur-slide',
    className: 'grid grid-cols-3 gap-3',
  },
};
export default meta;

type Story = StoryObj<typeof AnimatedGroup>;

const cards = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];

export const Grid: Story = {
  render: (args) => (
    <AnimatedGroup {...args}>
      {cards.map((label) => (
        <div key={label} className='rounded-lg border border-border bg-card p-6 text-center text-foreground'>
          {label}
        </div>
      ))}
    </AnimatedGroup>
  ),
};

export const Bounce: Story = {
  args: { preset: 'bounce', className: 'flex flex-col gap-2' },
  render: (args) => (
    <AnimatedGroup {...args}>
      {cards.slice(0, 3).map((label) => (
        <div key={label} className='rounded-md bg-primary px-4 py-2 text-primary-foreground'>
          {label}
        </div>
      ))}
    </AnimatedGroup>
  ),
};
