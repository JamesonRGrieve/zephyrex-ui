// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI NavbarMenu (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { HoveredLink, Menu, MenuItem, ProductItem } from './navbar-menu';

const NavDemo = () => {
  const [active, setActive] = useState<string | null>(null);
  return (
    <Menu setActive={setActive}>
      <MenuItem setActive={setActive} active={active} item='Services'>
        <div className='flex flex-col space-y-2 text-sm'>
          <HoveredLink href='#'>Web development</HoveredLink>
          <HoveredLink href='#'>Branding</HoveredLink>
        </div>
      </MenuItem>
      <MenuItem setActive={setActive} active={active} item='Products'>
        <ProductItem title='Algochurn' href='#' src='data:image/gif;base64,R0lGODlhAQABAAAAACw=' description='Prepare for tech interviews.' />
      </MenuItem>
    </Menu>
  );
};

const meta: Meta<typeof Menu> = { title: 'Aceternity/NavbarMenu', component: Menu, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Menu>;

export const Default: Story = {
  render: () => <NavDemo />,
};
