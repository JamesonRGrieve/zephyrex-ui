// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Terminal (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedSpan, Terminal, TypingAnimation } from './terminal';

const meta: Meta<typeof Terminal> = {
  title: 'Magic UI/Terminal',
  component: Terminal,
  tags: ['autodocs'],
  argTypes: { sequence: { control: 'boolean' }, startOnView: { control: 'boolean' } },
  args: { sequence: true, startOnView: true },
  render: (args) => (
    <Terminal {...args}>
      <TypingAnimation>&gt; pnpm add @zephyrex/ui</TypingAnimation>
      <AnimatedSpan className='text-green-500'>✔ Resolved 214 packages.</AnimatedSpan>
      <AnimatedSpan className='text-green-500'>✔ Linked @jgrieve/forms.</AnimatedSpan>
      <AnimatedSpan className='text-blue-500'>ℹ Updated 1 file: package.json</AnimatedSpan>
      <TypingAnimation className='text-muted-foreground'>Success! The library is installed.</TypingAnimation>
    </Terminal>
  ),
};
export default meta;

type Story = StoryObj<typeof Terminal>;

export const Sequenced: Story = {};

export const AllAtOnce: Story = { args: { sequence: false } };
