// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives TextScramble (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextScramble } from './text-scramble';

const meta: Meta<typeof TextScramble> = {
  title: 'Motion Primitives/TextScramble',
  component: TextScramble,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    duration: { control: { type: 'range', min: 0.2, max: 3, step: 0.1 } },
    speed: { control: { type: 'range', min: 0.01, max: 0.2, step: 0.01 } },
    characterSet: { control: 'text' },
    as: { control: 'text' },
    trigger: { control: 'boolean' },
    className: { control: 'text' },
    onScrambleComplete: { action: 'scrambleComplete' },
  },
  args: { children: 'Decrypting message', duration: 0.8, speed: 0.04, trigger: true },
};
export default meta;

type Story = StoryObj<typeof TextScramble>;

export const Default: Story = {
  render: (args) => <TextScramble {...args} className='font-mono text-2xl text-foreground' />,
};

export const NumericCharset: Story = {
  args: { children: '0042', characterSet: '0123456789' },
  render: (args) => <TextScramble {...args} className='font-mono text-3xl text-primary' />,
};
