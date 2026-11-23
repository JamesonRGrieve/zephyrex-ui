// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy RandomLetterSwapPingPong (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import RandomLetterSwapPingPong from './random-letter-swap-pingpong-anim';

const meta: Meta<typeof RandomLetterSwapPingPong> = {
  title: 'Fancy/RandomLetterSwapPingPong',
  component: RandomLetterSwapPingPong,
  tags: ['autodocs'],
  argTypes: { reverse: { control: 'boolean' } },
  args: { label: 'Random ping pong', reverse: true },
  decorators: [(Story) => <div className='text-4xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof RandomLetterSwapPingPong>;

export const Default: Story = {};
export const Small: Story = { args: { className: 'text-base' } };
