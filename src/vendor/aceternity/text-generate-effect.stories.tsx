// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI TextGenerateEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextGenerateEffect } from './text-generate-effect';

const meta: Meta<typeof TextGenerateEffect> = {
  title: 'Aceternity UI/TextGenerateEffect',
  component: TextGenerateEffect,
  tags: ['autodocs'],
  argTypes: {
    words: { control: 'text' },
    filter: { control: 'boolean' },
    duration: { control: { type: 'range', min: 0.1, max: 2, step: 0.1 } },
  },
  args: { words: 'Reveal each word as it generates in', filter: true, duration: 0.5 },
};
export default meta;

type Story = StoryObj<typeof TextGenerateEffect>;

export const Blurred: Story = {
  render: (args) => <TextGenerateEffect {...args} className='max-w-md text-primary' />,
};

export const NoFilter: Story = {
  args: { filter: false },
  render: Blurred.render,
};
