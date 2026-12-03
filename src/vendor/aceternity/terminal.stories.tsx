// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Terminal (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Terminal } from './terminal';

const meta: Meta<typeof Terminal> = {
  title: 'Aceternity/Terminal',
  component: Terminal,
  tags: ['autodocs'],
  args: {
    commands: ['npx shadcn@latest init', 'pnpm dev'],
    outputs: { 0: ['✔ Preflight checks.', '✔ Created components.json'], 1: ['ready - started server on http://localhost:3000'] },
    enableSound: false,
  },
};
export default meta;
type Story = StoryObj<typeof Terminal>;

export const Default: Story = {};
export const SlowTyping: Story = { args: { typingSpeed: 120, username: 'zephyrex' } };
