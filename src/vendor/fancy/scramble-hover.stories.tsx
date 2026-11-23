// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy ScrambleHover (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ScrambleHover from './scramble-hover';

const meta: Meta<typeof ScrambleHover> = {
  title: 'Fancy/ScrambleHover',
  component: ScrambleHover,
  tags: ['autodocs'],
  argTypes: {
    sequential: { control: 'boolean' },
    revealDirection: { control: 'radio', options: ['start', 'end', 'center'] },
    scrambleSpeed: { control: { type: 'range', min: 10, max: 200, step: 10 } },
    useOriginalCharsOnly: { control: 'boolean' },
  },
  args: { text: 'Hover to scramble', scrambleSpeed: 50, sequential: true, revealDirection: 'start' },
  decorators: [(Story) => <div className='text-3xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ScrambleHover>;

export const Sequential: Story = {};
export const Random: Story = { args: { sequential: false, maxIterations: 12 } };
export const FromCenter: Story = { args: { revealDirection: 'center', useOriginalCharsOnly: true } };
