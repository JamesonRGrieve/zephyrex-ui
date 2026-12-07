// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI BrowserWindow (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BrowserWindow } from './mock-browser-window';

const meta: Meta<typeof BrowserWindow> = {
  title: 'Cult UI/MockBrowserWindow',
  component: BrowserWindow,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'radio', options: ['sm', 'md', 'lg', 'xl'] },
    sidebarPosition: { control: 'radio', options: ['left', 'right', 'top', 'bottom'] },
    headerStyle: { control: 'radio', options: ['minimal', 'full'] },
    variant: { control: 'radio', options: ['chrome', 'safari', 'generic'] },
  },
  args: { children: <div className='p-6 text-sm'>Page content</div> },
};
export default meta;
type Story = StoryObj<typeof BrowserWindow>;

export const Minimal: Story = {};
export const ChromeWithAddress: Story = { args: { variant: 'chrome', headerStyle: 'full', url: 'https://zephyrex.ca' } };
export const SafariWithSidebar: Story = { args: { variant: 'safari', headerStyle: 'full', showSidebar: true, size: 'lg' } };
export const RightSidebar: Story = {
  args: { showSidebar: true, sidebarPosition: 'right', sidebarItems: [{ label: 'Inbox', badge: 12, active: true }, { label: 'Archive' }] },
};
