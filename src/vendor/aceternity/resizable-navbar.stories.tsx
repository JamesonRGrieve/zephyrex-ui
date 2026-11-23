// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ResizableNavbar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MobileNav, NavBody, NavItems, Navbar } from './resizable-navbar';

const meta: Meta<typeof Navbar> = { title: 'Aceternity/ResizableNavbar', component: Navbar, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Navbar>;

export const Default: Story = {
  render: () => <div className='relative h-96 w-full overflow-auto'><Navbar><NavBody><NavItems items={[{ name: 'Features', link: '#features' }, { name: 'Pricing', link: '#pricing' }]} /></NavBody><MobileNav><span>Menu</span></MobileNav></Navbar></div>,
};
