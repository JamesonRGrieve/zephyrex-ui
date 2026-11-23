// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy LetterSwapForward (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import LetterSwapForward from './letter-swap-forward-anim';

const meta: Meta<typeof LetterSwapForward> = {
  title: 'Fancy/LetterSwapForward',
  component: LetterSwapForward,
  tags: ['autodocs'],
  argTypes: { staggerFrom: { control: 'radio', options: ['first','last','center','random'] }, reverse: { control: 'boolean' }, staggerDuration: { control: { type: 'range', min: 0, max: 0.2, step: 0.01 } } },
  args: { label: 'Hover to swap', staggerFrom: 'first', reverse: true, staggerDuration: 0.03 },
  decorators: [(Story) => <div className='text-4xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof LetterSwapForward>;

export const Default: Story = {};
export const Small: Story = { args: { className: 'text-base' } };
