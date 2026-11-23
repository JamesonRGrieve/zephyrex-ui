// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI TypingAnimation (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TypingAnimation } from './typing-animation';

const meta: Meta<typeof TypingAnimation> = {
  title: 'Magic UI/TypingAnimation',
  component: TypingAnimation,
  tags: ['autodocs'],
  argTypes: {
    duration: { control: { type: 'range', min: 20, max: 400, step: 10 } },
    delay: { control: { type: 'range', min: 0, max: 3000, step: 100 } },
    pauseDelay: { control: { type: 'range', min: 0, max: 3000, step: 100 } },
    loop: { control: 'boolean' },
    startOnView: { control: 'boolean' },
    showCursor: { control: 'boolean' },
    blinkCursor: { control: 'boolean' },
    cursorStyle: { control: 'radio', options: ['line', 'block', 'underscore'] },
    as: { control: 'select', options: ['span', 'div', 'h1', 'h2', 'p'] },
  },
  args: {
    children: 'Typing animation',
    duration: 100,
    delay: 0,
    loop: false,
    startOnView: true,
    showCursor: true,
    blinkCursor: true,
    cursorStyle: 'line',
    className: 'text-4xl font-bold text-foreground',
  },
};
export default meta;

type Story = StoryObj<typeof TypingAnimation>;

export const Default: Story = {};

export const RotatingWords: Story = {
  args: { children: undefined, words: ['Design', 'Build', 'Ship'], loop: true, pauseDelay: 800 },
};

export const BlockCursor: Story = { args: { cursorStyle: 'block', as: 'h2' } };
