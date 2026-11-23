// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from './drawer';

describe('shadcn/Drawer (vendored, unmodified)', () => {
  it('stays closed until opened', () => {
    render(
      <Drawer>
        <DrawerTrigger>Open</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Goal</DrawerTitle>
          <DrawerDescription>Set it.</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    );
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('shows a dialog named by its title when open', () => {
    render(
      <Drawer open>
        <DrawerContent>
          <DrawerTitle>Goal</DrawerTitle>
          <DrawerDescription>Set it.</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    );
    expect(screen.getByRole('dialog', { name: 'Goal' })).toBeInTheDocument();
  });
});
