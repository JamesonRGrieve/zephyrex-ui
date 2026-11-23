// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI CodeComparison (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CodeComparison } from './code-comparison';

const beforeCode = `const items = data.map((d) => d.value);
const total = items.reduce((a, b) => a + b, 0);
return total;`;

const afterCode = `const total = data.reduce((sum, d) => sum + d.value, 0);
return total;`;

const meta: Meta<typeof CodeComparison> = {
  title: 'Magic UI/CodeComparison',
  component: CodeComparison,
  tags: ['autodocs'],
  argTypes: {
    language: { control: 'text' },
    filename: { control: 'text' },
    lightTheme: { control: 'text' },
    darkTheme: { control: 'text' },
    highlightColor: { control: 'color' },
  },
  args: {
    beforeCode,
    afterCode,
    language: 'typescript',
    filename: 'sum.ts',
    lightTheme: 'github-light',
    darkTheme: 'github-dark',
    highlightColor: '#ff3333',
  },
};
export default meta;

type Story = StoryObj<typeof CodeComparison>;

export const Default: Story = {
  render: (args) => <CodeComparison {...args} />,
};

export const CustomHighlight: Story = {
  args: { highlightColor: '#6d28d9' },
  render: Default.render,
};
