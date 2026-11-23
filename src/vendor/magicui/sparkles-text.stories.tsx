// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI SparklesText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SparklesText } from './sparkles-text';

const meta: Meta<typeof SparklesText> = {
  title: 'Magic UI/SparklesText',
  component: SparklesText,
  tags: ['autodocs'],
  argTypes: {
    sparklesCount: { control: { type: 'range', min: 0, max: 40, step: 1 } },
    colors: { control: 'object' },
    children: { control: 'text' },
  },
  args: { children: 'Sparkles', sparklesCount: 10, colors: { first: '#9E7AFF', second: '#FE8BBB' } },
};
export default meta;

type Story = StoryObj<typeof SparklesText>;

export const Default: Story = {};

export const Dense: Story = { args: { sparklesCount: 30 } };

export const Brand: Story = { args: { colors: { first: '#7c3aed', second: '#f59e0b' }, className: 'text-4xl' } };
