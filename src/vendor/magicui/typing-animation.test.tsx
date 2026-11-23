// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TypingAnimation } from './typing-animation';

const tick = (ms: number): void => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

describe('Magic UI/TypingAnimation (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('types the text one character per interval', () => {
    const { container } = render(
      <TypingAnimation startOnView={false} duration={50} showCursor={false}>
        abc
      </TypingAnimation>,
    );
    tick(50);
    expect(container.textContent).toBe('a');
    tick(50);
    tick(50);
    expect(container.textContent).toBe('abc');
  });

  it('shows a cursor while typing and hides it once complete', () => {
    const { container } = render(
      <TypingAnimation startOnView={false} duration={10}>
        ab
      </TypingAnimation>,
    );
    expect(container.textContent).toBe('|');
    tick(10);
    tick(10);
    expect(container.textContent).toBe('ab');
  });

  it('uses the requested cursor style', () => {
    render(
      <TypingAnimation startOnView={false} cursorStyle='block'>
        ab
      </TypingAnimation>,
    );
    expect(screen.getByText('▌')).toBeInTheDocument();
  });

  it('deletes and moves to the next word', () => {
    const { container } = render(
      <TypingAnimation startOnView={false} words={['ab', 'cd']} duration={10} deleteSpeed={10} pauseDelay={10} showCursor={false} />,
    );
    tick(10);
    tick(10); // typed "ab"
    tick(10); // reached the end: pause
    tick(10); // pause → deleting
    tick(10);
    tick(10); // deleted
    tick(10); // next word
    tick(10);
    expect(container.textContent).toBe('c');
  });

  it('renders as the requested element', () => {
    render(
      <TypingAnimation startOnView={false} as='h2'>
        hi
      </TypingAnimation>,
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});
