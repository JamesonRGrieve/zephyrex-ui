// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI DiaTextReveal (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DiaTextReveal } from './dia-text-reveal';

const meta: Meta<typeof DiaTextReveal> = {
  title: 'Magic UI/DiaTextReveal',
  component: DiaTextReveal,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text' },
    colors: { control: 'object' },
    textColor: { control: 'text' },
    duration: { control: { type: 'range', min: 0.5, max: 5, step: 0.25 } },
    delay: { control: { type: 'range', min: 0, max: 3, step: 0.25 } },
    repeat: { control: 'boolean' },
    repeatDelay: { control: { type: 'range', min: 0, max: 3, step: 0.25 } },
    startOnView: { control: 'boolean' },
    once: { control: 'boolean' },
    fixedWidth: { control: 'boolean' },
  },
  args: {
    text: 'Reveal me',
    duration: 1.5,
    delay: 0,
    repeat: false,
    startOnView: true,
    once: true,
  },
};
export default meta;

type Story = StoryObj<typeof DiaTextReveal>;

export const Default: Story = {
  render: (args) => <DiaTextReveal {...args} className='text-5xl font-bold' />,
};

export const Rotating: Story = {
  args: { text: ['Design', 'Develop', 'Deploy'], repeat: true },
  render: Default.render,
};

export const CustomColors: Story = {
  args: { text: 'zephyrex', colors: ['#6d28d9', '#22d3ee', '#a78bfa'] },
  render: Default.render,
};
