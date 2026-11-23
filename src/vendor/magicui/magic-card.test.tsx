// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MagicCard } from './magic-card';

describe('Magic UI/MagicCard (vendored, unmodified)', () => {
  it('renders its children above the effect layers', () => {
    render(<MagicCard>card body</MagicCard>);
    expect(screen.getByText('card body')).toHaveClass('z-40');
  });

  it('draws the spotlight layer in gradient mode', () => {
    const { container } = render(<MagicCard>x</MagicCard>);
    expect(container.querySelector('.z-30')).not.toHaveAttribute('aria-hidden');
  });

  it('draws a hidden glow orb in orb mode', () => {
    const { container } = render(<MagicCard mode='orb'>x</MagicCard>);
    expect(container.querySelector('.z-30')).toHaveAttribute('aria-hidden', 'true');
  });

  it('follows the pointer without throwing and merges a className', () => {
    const { container } = render(<MagicCard className='magic-x'>x</MagicCard>);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('magic-x');
    expect(() => {
      fireEvent.pointerEnter(root);
      fireEvent.pointerMove(root, { clientX: 20, clientY: 30 });
      fireEvent.pointerLeave(root);
    }).not.toThrow();
  });

  it('removes its window listeners on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<MagicCard>x</MagicCard>);
    unmount();
    expect(remove).toHaveBeenCalledWith('pointerout', expect.any(Function));
    expect(remove).toHaveBeenCalledWith('blur', expect.any(Function));
    remove.mockRestore();
  });
});
