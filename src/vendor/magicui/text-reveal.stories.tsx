// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI TextReveal (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextReveal } from './text-reveal';

const meta: Meta<typeof TextReveal> = {
  title: 'Magic UI/TextReveal',
  component: TextReveal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: { children: { control: 'text' } },
  args: { children: 'Scroll down and every word of this sentence lights up in turn.' },
};
export default meta;

type Story = StoryObj<typeof TextReveal>;

export const Default: Story = {};

export const Short: Story = { args: { children: 'Build. Ship. Repeat.' } };
