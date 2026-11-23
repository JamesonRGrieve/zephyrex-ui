// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy VerticalCutReveal (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import VerticalCutReveal from './vertical-cut-reveal';

const meta: Meta<typeof VerticalCutReveal> = {
  title: 'Fancy/VerticalCutReveal',
  component: VerticalCutReveal,
  tags: ['autodocs'],
  argTypes: {
    splitBy: { control: 'radio', options: ['words', 'characters', 'lines'] },
    staggerFrom: { control: 'radio', options: ['first', 'last', 'center', 'random'] },
    reverse: { control: 'boolean' },
  },
  args: { children: 'Every word cuts into view', splitBy: 'words', staggerFrom: 'first', staggerDuration: 0.1 },
  decorators: [(Story) => <div className='text-3xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof VerticalCutReveal>;

export const Words: Story = {};
export const Characters: Story = { args: { splitBy: 'characters', staggerDuration: 0.025 } };
export const FromLast: Story = { args: { staggerFrom: 'last', reverse: true } };
