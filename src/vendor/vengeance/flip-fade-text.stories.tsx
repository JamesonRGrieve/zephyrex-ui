// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI FlipFadeText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FlipFadeText } from './flip-fade-text';

const meta: Meta<typeof FlipFadeText> = {
  title: 'Vengeance UI/FlipFadeText',
  component: FlipFadeText,
  tags: ['autodocs'],
  argTypes: {
    interval: { control: { type: 'range', min: 800, max: 5000, step: 100 } },
    letterDuration: { control: { type: 'range', min: 0.1, max: 1.5, step: 0.05 } },
  },
  args: { interval: 2500, letterDuration: 0.6, staggerDelay: 0.1, exitStaggerDelay: 0.05 },
};
export default meta;

type Story = StoryObj<typeof FlipFadeText>;

export const Loading: Story = {};

export const CustomWords: Story = { args: { words: ['DESIGN', 'BUILD', 'SHIP'], interval: 1800 } };

export const Brand: Story = { args: { textClassName: 'text-primary', words: ['ZEPHYREX', 'UI'] } };
