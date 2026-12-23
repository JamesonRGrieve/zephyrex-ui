// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TypingKeyboard } from './typing-keyboard';

const screenOf = (c: HTMLElement) => c.querySelector('.tk-screen') as HTMLElement;
const keys = (c: HTMLElement) => [...c.querySelectorAll('.tk-key')];
// a stable reference: the effect restarts whenever typingSpeed changes identity
const STEADY: [number, number] = [10, 10];
const SLOW: [number, number] = [200, 200];

describe('Vengeance UI/TypingKeyboard (vendored, unmodified)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('builds a five-row keyboard in an isometric view', () => {
    const { container } = render(<TypingKeyboard autoTypeText='A' className='extra' />);
    expect(container.firstElementChild).toHaveClass('tk-container', 'extra');
    expect(keys(container)).toHaveLength(63);
    expect(container.querySelectorAll('.tk-keys')).toHaveLength(5);
    expect((container.querySelector('.tk-keyboard') as HTMLElement).style.transform).toBe(
      'perspective(10000px) rotateX(60deg) rotateZ(-35deg)',
    );
  });

  it('types the text after a 1.5s pause, pressing the matching key for 80ms', () => {
    const { container } = render(<TypingKeyboard autoTypeText='AB ' typingSpeed={STEADY} />);
    const screen = screenOf(container);
    act(() => {
      vi.advanceTimersByTime(1499);
    });
    expect(screen.textContent).toBe('');
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.textContent).toBe('A');
    // A is keycode 65, the 30th key (index 29)
    expect(keys(container)[29]).toHaveClass('tk-key--down');
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(screen.textContent).toBe('AB');
    expect(keys(container)[45]).toHaveClass('tk-key--down');
    act(() => {
      vi.advanceTimersByTime(80);
    });
    expect(keys(container)[29]).not.toHaveClass('tk-key--down');
    expect(screen.textContent).toBe('AB ');
    expect(keys(container)[56]).toHaveClass('tk-key--down');
  });

  it('clears the screen two seconds after finishing, then types again', () => {
    const { container } = render(<TypingKeyboard autoTypeText='HI' typingSpeed={STEADY} />);
    const screen = screenOf(container);
    act(() => {
      vi.advanceTimersByTime(1510);
    });
    expect(screen.textContent).toBe('HI');
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.textContent).toBe('');
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.textContent).toBe('H');
  });

  it('feeds scale and accents into its stylesheet', () => {
    const { container } = render(<TypingKeyboard scale={0.5} accentColor='#ff0000' secondaryAccent='#00ff00' />);
    const css = container.querySelector('style')?.textContent ?? '';
    expect(css).toContain('transform: scale(0.5)');
    expect(css).toContain('.tk-face--b1 { background: #ff0000; }');
    expect(css).toContain('.tk-face--o1 { background: #00ff00; }');
  });

  it('stops typing when unmounted', () => {
    const { container, unmount } = render(<TypingKeyboard autoTypeText='AB' typingSpeed={SLOW} />);
    const screen = screenOf(container);
    // A is typed at 1.5s and released at 1.58s; B would follow at 1.7s
    act(() => {
      vi.advanceTimersByTime(1580);
    });
    unmount();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.textContent).toBe('A');
  });
});
