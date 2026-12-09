// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI CodeBlock (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { CodeBlock } from './code-block';

const meta: Meta<typeof CodeBlock> = {
  title: 'Cult UI/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof CodeBlock>;

export const Single: Story = { args: { code: 'pnpm add @zephyrex/ui' } };

export const Tabs: Story = {
  args: {
    tabs: [
      { label: 'pnpm', code: 'pnpm add @zephyrex/ui', language: 'bash' },
      { label: 'npm', code: 'npm install @zephyrex/ui', language: 'bash' },
      { label: 'yarn', code: 'yarn add @zephyrex/ui', language: 'bash' },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('tab', { name: 'npm' }));
    await expect(canvas.getByRole('tab', { name: 'npm' })).toHaveAttribute('aria-selected', 'true');
  },
};
