// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RippleButton } from './ripple-button';

describe('Magic UI/RippleButton (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders its label inside a button', () => {
    render(<RippleButton>Tap</RippleButton>);
    expect(screen.getByRole('button', { name: 'Tap' })).toBeInTheDocument();
  });

  it('spawns a ripple in the ripple colour on click and calls onClick', () => {
    const onClick = vi.fn();
    const { container } = render(
      <RippleButton onClick={onClick} rippleColor='rgb(255, 0, 0)'>
        Tap
      </RippleButton>,
    );
    fireEvent.click(screen.getByRole('button'));
    const ripple = container.querySelector<HTMLElement>('.animate-rippling');
    expect(ripple).not.toBeNull();
    expect(ripple?.style.backgroundColor).toBe('rgb(255, 0, 0)');
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('removes the ripple once its duration has elapsed', () => {
    const { container } = render(<RippleButton duration='300ms'>Tap</RippleButton>);
    fireEvent.click(screen.getByRole('button'));
    expect(container.querySelectorAll('.animate-rippling')).toHaveLength(1);
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(container.querySelectorAll('.animate-rippling')).toHaveLength(0);
  });

  it('forwards the ref to the button element', () => {
    let node: HTMLButtonElement | null = null;
    render(
      <RippleButton
        ref={(el) => {
          node = el;
        }}
      >
        Tap
      </RippleButton>,
    );
    expect(node).toBeInstanceOf(HTMLButtonElement);
  });
});
