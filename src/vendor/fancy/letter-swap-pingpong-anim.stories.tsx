// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy LetterSwapPingPong (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import LetterSwapPingPong from './letter-swap-pingpong-anim';

const meta: Meta<typeof LetterSwapPingPong> = {
  title: 'Fancy/LetterSwapPingPong',
  component: LetterSwapPingPong,
  tags: ['autodocs'],
  argTypes: { staggerFrom: { control: 'radio', options: ['first','last','center','random'] }, reverse: { control: 'boolean' } },
  args: { label: 'Ping pong', staggerFrom: 'center', reverse: true },
  decorators: [(Story) => <div className='text-4xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof LetterSwapPingPong>;

export const Default: Story = {};
export const Small: Story = { args: { className: 'text-base' } };
