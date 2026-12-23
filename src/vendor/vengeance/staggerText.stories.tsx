// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI TextAnimation (staggerText, MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import TextAnimation from './staggerText';

const meta: Meta<typeof TextAnimation> = {
  title: 'Vengeance UI/TextAnimation',
  component: TextAnimation,
  tags: ['autodocs'],
  argTypes: {
    divideBy: { control: 'inline-radio', options: ['word', 'letter'] },
    delay: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
  },
  decorators: [
    (Story) => (
      <h2 className='text-5xl font-bold tracking-tight'>
        <Story />
      </h2>
    ),
  ],
  args: { children: 'Interfaces that move with intent', divideBy: 'word', delay: 0 },
};
export default meta;

type Story = StoryObj<typeof TextAnimation>;

export const ByWord: Story = {};

export const ByLetter: Story = { args: { divideBy: 'letter', children: 'Letter by letter' } };

export const Delayed: Story = { args: { delay: 0.8 } };
