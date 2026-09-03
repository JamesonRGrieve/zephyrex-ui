// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TextLoop (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextLoop } from './text-loop';

const meta: Meta<typeof TextLoop> = {
  title: 'Motion Primitives/TextLoop',
  component: TextLoop,
  tags: ['autodocs'],
  argTypes: { interval: { control: { type: 'range', min: 0.5, max: 5, step: 0.5 } } },
};
export default meta;

type Story = StoryObj<typeof TextLoop>;

export const Default: Story = {
  render: (args) => (
    <p className='text-lg'>
      Build{' '}
      <TextLoop {...args} className='font-semibold text-primary'>
        <span>faster</span>
        <span>bolder</span>
        <span>together</span>
      </TextLoop>
    </p>
  ),
};
