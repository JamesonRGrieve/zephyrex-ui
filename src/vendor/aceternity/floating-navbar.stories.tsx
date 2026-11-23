// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI FloatingNavbar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FloatingNav } from './floating-navbar';


const meta: Meta<typeof FloatingNav> = { title: 'Aceternity/FloatingNavbar', component: FloatingNav, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof FloatingNav>;

export const Default: Story = {
  render: () => <FloatingNav navItems={[{ name: 'Home', link: '#' }, { name: 'About', link: '#about' }, { name: 'Contact', link: '#contact' }]} />,
};
