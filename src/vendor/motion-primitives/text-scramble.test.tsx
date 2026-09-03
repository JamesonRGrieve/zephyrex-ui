// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TextScramble } from './text-scramble';

afterEach(() => {
  vi.useRealTimers();
});

describe('Motion Primitives/TextScramble (vendored, unmodified)', () => {
  it('renders the target text on initial paint', () => {
    vi.useFakeTimers();
    render(<TextScramble>hello</TextScramble>);
    expect(screen.getByText('hello')).toBeInTheDocument();
  });

  it('resolves back to the final text and fires onScrambleComplete', () => {
    vi.useFakeTimers();
    const onDone = vi.fn();
    const { container } = render(
      <TextScramble duration={0.4} speed={0.04} onScrambleComplete={onDone}>
        done
      </TextScramble>,
    );
    act(() => {
      for (let i = 0; i < 15; i++) {
        vi.advanceTimersByTime(40);
      }
    });
    expect(container).toHaveTextContent('done');
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('renders children without scrambling when trigger is false', () => {
    render(<TextScramble trigger={false}>static</TextScramble>);
    expect(screen.getByText('static')).toBeInTheDocument();
  });
});
