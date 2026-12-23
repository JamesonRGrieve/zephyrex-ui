// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Marquee (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { Marquee } from './marquee';

const meta: Meta<typeof Marquee> = {
  title: 'Magic UI/Marquee',
  component: Marquee,
  tags: ['autodocs'],
  argTypes: {
    reverse: { control: 'boolean' },
    pauseOnHover: { control: 'boolean' },
    vertical: { control: 'boolean' },
    repeat: { control: { type: 'range', min: 1, max: 8, step: 1 } },
  },
  args: { reverse: false, pauseOnHover: true, vertical: false, repeat: 4 },
};
export default meta;

type Story = StoryObj<typeof Marquee>;

const Pill = ({ children }: { children: ReactNode }) => (
  <span className='rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground'>{children}</span>
);

export const Horizontal: Story = {
  render: (args) => (
    <Marquee {...args}>
      <Pill>zephyrex</Pill>
      <Pill>motion</Pill>
      <Pill>shaders</Pill>
      <Pill>forms</Pill>
    </Marquee>
  ),
};

export const Reverse: Story = {
  args: { reverse: true },
  render: Horizontal.render,
};

export const Vertical: Story = {
  args: { vertical: true },
  render: (args) => (
    <div className='h-64'>
      <Marquee {...args} className='h-full'>
        <Pill>alpha</Pill>
        <Pill>beta</Pill>
        <Pill>gamma</Pill>
      </Marquee>
    </div>
  ),
};
