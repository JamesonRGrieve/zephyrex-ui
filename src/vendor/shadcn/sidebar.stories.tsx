// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Sidebar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from './sidebar';

const meta: Meta<typeof Sidebar> = {
  title: 'shadcn/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    side: { control: 'radio', options: ['left', 'right'] },
    variant: { control: 'radio', options: ['sidebar', 'floating', 'inset'] },
    collapsible: { control: 'radio', options: ['offcanvas', 'icon', 'none'] },
  },
  args: { side: 'left', variant: 'sidebar', collapsible: 'offcanvas' },
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarMenu>
              {['Home', 'Inbox', 'Settings'].map((label) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton isActive={label === 'Home'}>{label}</SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className='flex h-12 items-center gap-2 border-b px-4'>
          <SidebarTrigger />
          <span className='text-sm'>Dashboard</span>
        </header>
      </SidebarInset>
    </SidebarProvider>
  ),
};
export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {};
export const Floating: Story = { args: { variant: 'floating' } };
export const IconCollapse: Story = { args: { collapsible: 'icon' } };
