// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Lens } from './lens';

describe('Aceternity/Lens (vendored, unmodified)', () => {
  it('shows a zoomed copy only while hovered', async () => {
    render(<Lens zoomFactor={2}><span>Target</span></Lens>);
    expect(screen.getAllByText('Target')).toHaveLength(1);
    const root = screen.getByText('Target').parentElement as HTMLElement;
    fireEvent.mouseEnter(root);
    fireEvent.mouseMove(root, { clientX: 30, clientY: 40 });
    const copies = screen.getAllByText('Target');
    expect(copies).toHaveLength(2);
    const zoom = copies[1].parentElement as HTMLElement;
    expect(zoom.style.transform).toBe('scale(2)');
    expect(zoom.style.transformOrigin).toBe('30px 40px');
    fireEvent.mouseLeave(root);
    await waitFor(() => expect(screen.getAllByText('Target')).toHaveLength(1));
  });

  it('is always on at a fixed position when static', () => {
    render(<Lens isStatic position={{ x: 10, y: 20 }}><span>Target</span></Lens>);
    const copies = screen.getAllByText('Target');
    expect(copies).toHaveLength(2);
    expect((copies[1].parentElement as HTMLElement).style.transformOrigin).toBe('10px 20px');
  });

  it('defers to a controlled hovering prop', () => {
    const setHovering = vi.fn();
    render(<Lens hovering setHovering={setHovering}><span>Target</span></Lens>);
    expect(screen.getAllByText('Target')).toHaveLength(2);
    fireEvent.mouseLeave(screen.getAllByText('Target')[0].parentElement as HTMLElement);
    expect(setHovering).toHaveBeenCalledWith(false);
  });
});
