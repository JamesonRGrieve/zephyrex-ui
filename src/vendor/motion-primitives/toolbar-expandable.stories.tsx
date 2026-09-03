// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives ToolbarExpandable (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ToolbarExpandable from './toolbar-expandable';

const meta: Meta<typeof ToolbarExpandable> = {
  title: 'Motion Primitives/ToolbarExpandable',
  component: ToolbarExpandable,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof ToolbarExpandable>;

export const Default: Story = {
  render: () => (
    <div className='relative flex h-72 w-full items-end justify-center rounded-lg border border-border bg-muted'>
      <ToolbarExpandable />
    </div>
  ),
};
