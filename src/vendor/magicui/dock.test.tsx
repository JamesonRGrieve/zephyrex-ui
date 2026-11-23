// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dock, DockIcon, dockVariants } from './dock';

describe('Magic UI/Dock (vendored, unmodified)', () => {
  it('renders its dock icons', () => {
    render(
      <Dock>
        <DockIcon>
          <span>A</span>
        </DockIcon>
        <DockIcon>
          <span>B</span>
        </DockIcon>
      </Dock>,
    );
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
  });

  it('centers icons by default and top-aligns when direction is top', () => {
    const { container: mid } = render(
      <Dock>
        <DockIcon>x</DockIcon>
      </Dock>,
    );
    const { container: top } = render(
      <Dock direction='top'>
        <DockIcon>x</DockIcon>
      </Dock>,
    );
    expect(mid.firstElementChild).toHaveClass('items-center');
    expect(top.firstElementChild).toHaveClass('items-start');
  });

  it('applies the dock layout utilities and merges className', () => {
    const { container } = render(
      <Dock className='dock-x'>
        <DockIcon>x</DockIcon>
      </Dock>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('flex');
    expect(root).toHaveClass('dock-x');
  });

  it('DockIcon renders a rounded, aspect-square container around its child', () => {
    const { container } = render(
      <DockIcon className='icon-x'>
        <span>icon</span>
      </DockIcon>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('rounded-full');
    expect(root).toHaveClass('aspect-square');
    expect(root).toHaveClass('icon-x');
    expect(screen.getByText('icon')).toBeInTheDocument();
  });

  it('dockVariants produces the base layout class string', () => {
    expect(dockVariants()).toContain('flex');
  });
});
