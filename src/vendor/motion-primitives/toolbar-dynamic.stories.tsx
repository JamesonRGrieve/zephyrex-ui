// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives ToolbarDynamic (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ToolbarDynamic from './toolbar-dynamic';

const meta: Meta<typeof ToolbarDynamic> = {
  title: 'Motion Primitives/ToolbarDynamic',
  component: ToolbarDynamic,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof ToolbarDynamic>;

export const Default: Story = {
  render: () => (
    <div className='relative flex h-56 w-full items-end justify-center rounded-lg border border-border bg-muted'>
      <ToolbarDynamic />
    </div>
  ),
};
