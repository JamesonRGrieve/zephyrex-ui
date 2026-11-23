// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui ContextMenu (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from './context-menu';

const meta: Meta<typeof ContextMenu> = { title: 'shadcn/ContextMenu', component: ContextMenu, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ContextMenu>;

export const Default: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className='flex h-36 w-72 items-center justify-center rounded-md border border-dashed text-sm'>
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent className='w-56'>
        <ContextMenuItem>
          Back <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem disabled>Save as…</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};
