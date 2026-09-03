// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dock, DockIcon, DockItem, DockLabel } from './dock';

function Basic() {
  return (
    <Dock>
      <DockItem>
        <DockLabel>Home</DockLabel>
        <DockIcon>
          <span>home-icon</span>
        </DockIcon>
      </DockItem>
      <DockItem>
        <DockLabel>Search</DockLabel>
        <DockIcon>
          <span>search-icon</span>
        </DockIcon>
      </DockItem>
    </Dock>
  );
}

describe('Motion Primitives/Dock (vendored, unmodified)', () => {
  it('renders an accessible toolbar', () => {
    render(<Basic />);
    const toolbar = screen.getByRole('toolbar');
    expect(toolbar).toHaveAttribute('aria-label', 'Application dock');
  });

  it('renders each item as a focusable button-role element', () => {
    render(<Basic />);
    const items = screen.getAllByRole('button');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveAttribute('tabindex', '0');
  });

  it('renders the icon content while keeping labels hidden until hover', () => {
    render(<Basic />);
    expect(screen.getByText('home-icon')).toBeInTheDocument();
    expect(screen.getByText('search-icon')).toBeInTheDocument();
    // Labels only mount once the item is hovered (isHovered === 1).
    expect(screen.queryByText('Home')).not.toBeInTheDocument();
  });
});
