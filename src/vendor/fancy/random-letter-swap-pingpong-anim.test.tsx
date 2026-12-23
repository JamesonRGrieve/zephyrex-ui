// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RandomLetterSwapPingPong from './random-letter-swap-pingpong-anim';

describe('Fancy/RandomLetterSwapPingPong (vendored, unmodified)', () => {
  it('keeps the full label for screen readers and hides the letters', () => {
    const { container } = render(<RandomLetterSwapPingPong label='hello' />);
    expect(screen.getByText('hello')).toHaveClass('sr-only');
    const hidden = container.querySelectorAll('[aria-hidden="true"]');
    expect(hidden.length).toBeGreaterThanOrEqual(5);
  });

  it('survives hover and forwards clicks', async () => {
    const onClick = vi.fn();
    const { container } = render(<RandomLetterSwapPingPong label='hi' onClick={onClick} />);
    const root = container.firstElementChild as HTMLElement;
    expect(() => {
      fireEvent.mouseEnter(root);
      fireEvent.pointerEnter(root);
      fireEvent.mouseLeave(root);
    }).not.toThrow();
    fireEvent.click(root);
    expect(onClick).toHaveBeenCalledOnce();
    // The hover handler is debounced with a trailing call (100 ms) that upstream
    // never cancels on unmount; stay mounted until it has run.
    await new Promise((resolve) => {
      setTimeout(resolve, 150);
    });
  });

  it('merges a className onto the root', () => {
    const { container } = render(<RandomLetterSwapPingPong label='x' className='fancy-x' />);
    expect(container.firstElementChild?.className).toContain('fancy-x');
  });
});
