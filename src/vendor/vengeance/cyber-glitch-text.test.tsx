// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CyberGlitchText } from './cyber-glitch-text';

const base = (container: HTMLElement) => container.querySelector('span.z-10');

describe('Vengeance UI/CyberGlitchText (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('scrambles on mount and resolves to the text, three ticks per letter', () => {
    const { container } = render(<CyberGlitchText text='HACK' scrambleDuration={10} />);
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(base(container)?.textContent).toHaveLength(4);
    expect(base(container)?.textContent).not.toBe('HACK');
    act(() => {
      vi.advanceTimersByTime(10 * 13);
    });
    expect(base(container)).toHaveTextContent(/^HACK$/);
  });

  it('shows the text as is when mount scrambling is off', () => {
    const { container } = render(<CyberGlitchText text='calm' scrambleOnMount={false} className='text-xl' />);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(base(container)).toHaveTextContent(/^calm$/);
    expect(container.firstElementChild).toHaveClass('inline-block', 'text-xl');
  });

  it('adds two hidden chromatic layers while hovered, and rescrambles', () => {
    const { container } = render(<CyberGlitchText text='GRID' scrambleOnMount={false} scrambleDuration={10} />);
    const root = container.firstElementChild as HTMLElement;
    fireEvent.mouseEnter(root);
    const layers = container.querySelectorAll('span[aria-hidden="true"]');
    expect(layers).toHaveLength(2);
    expect(layers[0]).toHaveClass('text-red-500');
    expect(layers[1]).toHaveClass('text-blue-500');
    act(() => {
      vi.advanceTimersByTime(10 * 13);
    });
    expect(base(container)).toHaveTextContent(/^GRID$/);
    fireEvent.mouseLeave(root);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(0);
  });

  it('stops its interval on unmount', () => {
    const clear = vi.spyOn(globalThis, 'clearInterval');
    const { unmount } = render(<CyberGlitchText text='bye' scrambleDuration={10} />);
    clear.mockClear();
    unmount();
    expect(clear).toHaveBeenCalled();
    clear.mockRestore();
  });
});
