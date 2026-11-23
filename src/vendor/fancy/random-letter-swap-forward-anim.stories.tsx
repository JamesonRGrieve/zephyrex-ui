// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy RandomLetterSwapForward (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import RandomLetterSwapForward from './random-letter-swap-forward-anim';

const meta: Meta<typeof RandomLetterSwapForward> = {
  title: 'Fancy/RandomLetterSwapForward',
  component: RandomLetterSwapForward,
  tags: ['autodocs'],
  argTypes: { reverse: { control: 'boolean' }, staggerDuration: { control: { type: 'range', min: 0, max: 0.2, step: 0.01 } } },
  args: { label: 'Random swap', reverse: true, staggerDuration: 0.02 },
  decorators: [(Story) => <div className='text-4xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof RandomLetterSwapForward>;

export const Default: Story = {};
export const Small: Story = { args: { className: 'text-base' } };
