// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI SpinningText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SpinningText } from './spinning-text';

const meta: Meta<typeof SpinningText> = {
  title: 'Magic UI/SpinningText',
  component: SpinningText,
  tags: ['autodocs'],
  argTypes: {
    duration: { control: { type: 'range', min: 2, max: 30, step: 1 } },
    radius: { control: { type: 'range', min: 2, max: 15, step: 0.5 } },
    reverse: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: { children: 'learn more • earn more • grow more • ', duration: 10, radius: 6, reverse: false },
  decorators: [
    (Story) => (
      <div className='flex h-64 w-64 items-center justify-center text-foreground'>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof SpinningText>;

export const Default: Story = {};

export const Reverse: Story = { args: { reverse: true, duration: 6 } };

export const FromArray: Story = { args: { children: ['zephyrex ', '• ', 'ui ', '• '] } };
