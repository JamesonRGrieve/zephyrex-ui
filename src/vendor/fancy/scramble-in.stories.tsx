// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy ScrambleIn (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ScrambleIn from './scramble-in';

const meta: Meta<typeof ScrambleIn> = {
  title: 'Fancy/ScrambleIn',
  component: ScrambleIn,
  tags: ['autodocs'],
  argTypes: {
    scrambleSpeed: { control: { type: 'range', min: 10, max: 150, step: 10 } },
    scrambledLetterCount: { control: { type: 'range', min: 1, max: 8, step: 1 } },
    autoStart: { control: 'boolean' },
  },
  args: {
    text: 'Scramble into place',
    scrambleSpeed: 50,
    scrambledLetterCount: 2,
    autoStart: true,
  },
};
export default meta;

type Story = StoryObj<typeof ScrambleIn>;

export const Default: Story = {
  render: (args) => (
    <div className='font-mono text-2xl text-primary'>
      <ScrambleIn {...args} scrambledClassName='text-muted-foreground' />
    </div>
  ),
};
