// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Sidebar, SidebarContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from './sidebar';

const renderSidebar = () =>
  render(
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>Home</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarTrigger />
    </SidebarProvider>,
  );

describe('shadcn/Sidebar (vendored, unmodified)', () => {
  it('renders menu buttons, marking the active one', () => {
    renderSidebar();
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute('data-active', 'true');
  });

  it('collapses and expands from the trigger', async () => {
    const { container } = renderSidebar();
    const state = () => container.querySelector('[data-state]')?.getAttribute('data-state');
    expect(state()).toBe('expanded');
    await userEvent.click(screen.getByRole('button', { name: 'Toggle Sidebar' }));
    expect(state()).toBe('collapsed');
  });

  it('toggles with the Ctrl/Cmd+B shortcut', async () => {
    const { container } = renderSidebar();
    await userEvent.keyboard('{Control>}b{/Control}');
    expect(container.querySelector('[data-state]')?.getAttribute('data-state')).toBe('collapsed');
  });
});
