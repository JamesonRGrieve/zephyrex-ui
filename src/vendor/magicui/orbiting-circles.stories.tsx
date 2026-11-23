// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI OrbitingCircles (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { OrbitingCircles } from './orbiting-circles';

const Dot = ({ label }: { label: string }) => (
  <span className='flex size-full items-center justify-center rounded-full bg-primary text-xs text-primary-foreground'>
    {label}
  </span>
);

const meta: Meta<typeof OrbitingCircles> = {
  title: 'Magic UI/OrbitingCircles',
  component: OrbitingCircles,
  tags: ['autodocs'],
  argTypes: {
    radius: { control: { type: 'range', min: 40, max: 200, step: 10 } },
    duration: { control: { type: 'range', min: 2, max: 60, step: 1 } },
    speed: { control: { type: 'range', min: 0.25, max: 4, step: 0.25 } },
    iconSize: { control: { type: 'range', min: 16, max: 64, step: 2 } },
    reverse: { control: 'boolean' },
    path: { control: 'boolean' },
  },
  args: { radius: 120, duration: 20, speed: 1, iconSize: 30, reverse: false, path: true },
  decorators: [
    (Story) => (
      <div className='relative flex h-80 w-full items-center justify-center overflow-hidden'>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <OrbitingCircles {...args}>
      <Dot label='A' />
      <Dot label='B' />
      <Dot label='C' />
      <Dot label='D' />
    </OrbitingCircles>
  ),
};
export default meta;

type Story = StoryObj<typeof OrbitingCircles>;

export const Default: Story = {};

export const ReverseWithoutPath: Story = { args: { reverse: true, path: false } };

export const SmallFast: Story = { args: { radius: 60, speed: 3, iconSize: 20 } };
