// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI WordRotate (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { WordRotate } from './word-rotate';

const meta: Meta<typeof WordRotate> = {
  title: 'Magic UI/WordRotate',
  component: WordRotate,
  tags: ['autodocs'],
  argTypes: {
    duration: { control: { type: 'range', min: 500, max: 5000, step: 100 } },
    words: { control: 'object' },
  },
  args: {
    words: ['Build', 'Ship', 'Iterate'],
    duration: 2500,
    className: 'text-4xl font-bold text-foreground',
  },
};
export default meta;

type Story = StoryObj<typeof WordRotate>;

export const Default: Story = {};

export const Fast: Story = { args: { duration: 800 } };

export const SingleWord: Story = { args: { words: ['Steady'] } };
