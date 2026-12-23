// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AsciiGlitchRipple } from './ascii-glitch-ripple';

const TEXT = 'HELLO WORLD';

const sized = (el: HTMLElement) => {
  el.getBoundingClientRect = () =>
    ({ left: 0, top: 0, right: 110, bottom: 20, width: 110, height: 20, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
  return el;
};

describe('Vengeance UI/AsciiGlitchRipple (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'Date'] });
  });
  afterEach(() => vi.useRealTimers());

  it('renders its text as a link by default, or as the given element', () => {
    const { unmount } = render(
      <AsciiGlitchRipple href='/docs' className='extra'>
        {TEXT}
      </AsciiGlitchRipple>,
    );
    const link = screen.getByRole('link', { name: TEXT });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveClass('extra', 'inline-block');
    unmount();
    render(<AsciiGlitchRipple as='span'>{TEXT}</AsciiGlitchRipple>);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText(TEXT).tagName).toBe('SPAN');
  });

  it('scrambles from the pointer on hover, keeps spaces, then restores the text and width', () => {
    render(<AsciiGlitchRipple as='span'>{TEXT}</AsciiGlitchRipple>);
    const el = sized(screen.getByText(TEXT));
    fireEvent.mouseEnter(el, { clientX: 0 });
    expect(el).toHaveClass('as');
    expect(el.style.width).toBe('110px');

    act(() => {
      vi.advanceTimersByTime(100);
    });
    const scrambled = el.textContent;
    expect(scrambled).not.toBe(TEXT);
    expect(scrambled).toHaveLength(TEXT.length);
    expect(scrambled[5]).toBe(' ');
    // the wave starts at the pointer: the first glyph is replaced first
    expect(scrambled[0]).not.toBe('H');

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(el.textContent).toBe(TEXT);
    expect(el).not.toHaveClass('as');
    expect(el.style.width).toBe('');
  });

  it('scrambles spaces too when preserveSpaces is off', () => {
    // at 400ms the wavefront (radius 0.4 * (10 + 5) = 6) sits on the space at index 5
    const { unmount } = render(
      <AsciiGlitchRipple as='span' preserveSpaces={false} chars='#'>
        {TEXT}
      </AsciiGlitchRipple>,
    );
    let el = sized(screen.getByText(TEXT));
    fireEvent.mouseEnter(el, { clientX: 0 });
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(el.textContent[5]).toBe('#');
    unmount();

    render(
      <AsciiGlitchRipple as='span' chars='#'>
        {TEXT}
      </AsciiGlitchRipple>,
    );
    el = sized(screen.getByText(TEXT));
    fireEvent.mouseEnter(el, { clientX: 0 });
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(el.textContent[5]).toBe(' ');
    expect(el.textContent[4]).toBe('#');
  });

  it('stops scheduling frames once unmounted mid-ripple', () => {
    const { unmount } = render(<AsciiGlitchRipple as='span'>{TEXT}</AsciiGlitchRipple>);
    const el = sized(screen.getByText(TEXT));
    fireEvent.mouseEnter(el, { clientX: 0 });
    act(() => {
      vi.advanceTimersByTime(100);
    });
    const frozen = el.textContent;
    expect(frozen).not.toBe(TEXT);
    unmount();
    // a surviving frame loop would keep scrambling, then restore the text once the wave ends
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(el.textContent).toBe(frozen);
  });
});
