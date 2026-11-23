// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Sidebar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Sidebar, SidebarBody, SidebarLink } from './sidebar';

const meta: Meta<typeof Sidebar> = { title: 'Aceternity/Sidebar', component: Sidebar, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  render: () => <div className='flex h-96 w-full overflow-hidden rounded-md border'><Sidebar><SidebarBody><SidebarLink link={{ label: 'Dashboard', href: '#', icon: <span>▣</span> }} /><SidebarLink link={{ label: 'Settings', href: '#', icon: <span>⚙</span> }} /></SidebarBody></Sidebar></div>,
};
