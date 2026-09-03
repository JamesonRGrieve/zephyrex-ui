// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy Typewriter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import Typewriter from './typewriter';

const meta: Meta<typeof Typewriter> = {
  title: 'Fancy/Typewriter',
  component: Typewriter,
  tags: ['autodocs'],
  argTypes: {
    speed: { control: { type: 'range', min: 10, max: 200, step: 10 } },
    deleteSpeed: { control: { type: 'range', min: 10, max: 200, step: 10 } },
    waitTime: { control: { type: 'range', min: 500, max: 4000, step: 250 } },
    loop: { control: 'boolean' },
    showCursor: { control: 'boolean' },
    cursorChar: { control: 'text' },
  },
  args: {
    text: ['Build faster', 'Ship bolder', 'Stay cohesive'],
    speed: 60,
    deleteSpeed: 30,
    waitTime: 2000,
    loop: true,
    showCursor: true,
    cursorChar: '|',
  },
};
export default meta;

type Story = StoryObj<typeof Typewriter>;

export const Cycling: Story = {
  render: (args) => <Typewriter {...args} className='text-3xl font-semibold text-primary' />,
};

export const SingleNoCursor: Story = {
  args: { text: 'Just one line', loop: false, showCursor: false },
  render: Cycling.render,
};
