// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AnimatedSpan, Terminal, TypingAnimation } from './terminal';

const tick = (ms: number): void => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

describe('Magic UI/Terminal (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders a window with its lines inside a code block', () => {
    const { container } = render(
      <Terminal sequence={false}>
        <AnimatedSpan>line one</AnimatedSpan>
      </Terminal>,
    );
    expect(container.querySelector('pre code')).not.toBeNull();
    expect(screen.getByText('line one')).toBeInTheDocument();
  });

  it('types a standalone line one character per interval', () => {
    render(
      <TypingAnimation startOnView={false} duration={10}>
        abc
      </TypingAnimation>,
    );
    // The start timeout fires first; the typing interval starts after it.
    for (let i = 0; i < 5; i++) {
      tick(10);
    }
    expect(screen.getByText('abc')).toBeInTheDocument();
  });

  it('waits for the start delay before typing', () => {
    const { container } = render(
      <TypingAnimation startOnView={false} delay={100} duration={10}>
        hi
      </TypingAnimation>,
    );
    tick(50);
    expect(container.textContent).toBe('');
    tick(100);
    tick(20);
    expect(container.textContent).not.toBe('');
  });

  it('types the first sequenced line before the second starts', () => {
    render(
      <Terminal startOnView={false}>
        <TypingAnimation duration={10}>ab</TypingAnimation>
        <TypingAnimation duration={10}>cd</TypingAnimation>
      </Terminal>,
    );
    tick(10);
    tick(10);
    expect(screen.getByText('ab')).toBeInTheDocument();
    expect(screen.queryByText('cd')).toBeNull();
    for (let i = 0; i < 5; i++) {
      tick(10);
    }
    expect(screen.getByText('cd')).toBeInTheDocument();
  });

  it('rejects non-string typing content', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    // @ts-expect-error children must be a string; this checks the runtime guard
    expect(() => render(<TypingAnimation>{<b>x</b>}</TypingAnimation>)).toThrow('children must be a string');
    spy.mockRestore();
  });
});
