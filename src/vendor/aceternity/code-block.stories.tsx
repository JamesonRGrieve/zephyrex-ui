// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI CodeBlock (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CodeBlock } from './code-block';

const meta: Meta<typeof CodeBlock> = { title: 'Aceternity/CodeBlock', component: CodeBlock, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof CodeBlock>;

export const Default: Story = {
  render: () => <div className='max-w-2xl'><CodeBlock language='tsx' filename='Button.tsx' highlightLines={[2]} code={"export const Button = () => (\n  <button>Click</button>\n);"} /></div>,
};
