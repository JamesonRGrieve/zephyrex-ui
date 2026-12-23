// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { Pointer } from './pointer';

const renderInArea = (children?: ReactNode) =>
  render(
    <div data-testid='area'>
      <Pointer>{children}</Pointer>
    </div>,
  );

describe('Magic UI/Pointer (vendored, unmodified)', () => {
  it('hides the native cursor on its parent', () => {
    renderInArea();
    expect(screen.getByTestId('area').style.cursor).toBe('none');
  });

  it('shows the default arrow only while the mouse is over the parent', () => {
    const { container } = renderInArea();
    expect(container.querySelector('svg')).toBeNull();
    fireEvent.mouseMove(screen.getByTestId('area'), { clientX: 10, clientY: 20 });
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('renders custom children as the pointer', () => {
    renderInArea(<span>dot</span>);
    fireEvent.mouseEnter(screen.getByTestId('area'), { clientX: 1, clientY: 1 });
    expect(screen.getByText('dot')).toBeInTheDocument();
  });

  it('restores the parent cursor on unmount', () => {
    const { unmount } = renderInArea();
    const area = screen.getByTestId('area');
    unmount();
    expect(area.style.cursor).toBe('');
  });
});
