// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Sidebar, SidebarBody, SidebarLink } from './sidebar';

describe('Aceternity/Sidebar (vendored, unmodified)', () => {
  it('renders its links with labels and hrefs', () => {
    render(
      <Sidebar open setOpen={() => undefined}>
        <SidebarBody>
          <SidebarLink link={{ label: 'Dashboard', href: '/d', icon: <span>i</span> }} />
        </SidebarBody>
      </Sidebar>,
    );
    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '/d');
    expect(screen.getAllByText('Dashboard').length).toBeGreaterThan(0);
  });
});
