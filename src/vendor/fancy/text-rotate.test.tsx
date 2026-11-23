// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import TextRotate, { type TextRotateRef } from './text-rotate';

describe('Fancy/TextRotate (vendored, unmodified)', () => {
  it('shows the first text, with an accessible copy', () => {
    render(<TextRotate texts={['one', 'two']} auto={false} />);
    expect(screen.getByText('one', { selector: '.sr-only' })).toBeInTheDocument();
  });

  it('moves through the texts with next, previous, jumpTo and reset', () => {
    const ref = createRef<TextRotateRef>();
    const onNext = vi.fn();
    render(<TextRotate ref={ref} texts={['one', 'two', 'three']} auto={false} onNext={onNext} />);
    act(() => ref.current?.next());
    expect(screen.getByText('two', { selector: '.sr-only' })).toBeInTheDocument();
    expect(onNext).toHaveBeenCalledWith(1);
    act(() => ref.current?.jumpTo(2));
    expect(screen.getByText('three', { selector: '.sr-only' })).toBeInTheDocument();
    act(() => ref.current?.previous());
    expect(screen.getByText('two', { selector: '.sr-only' })).toBeInTheDocument();
    act(() => ref.current?.reset());
    expect(screen.getByText('one', { selector: '.sr-only' })).toBeInTheDocument();
  });

  it('rotates on its own interval', () => {
    vi.useFakeTimers();
    render(<TextRotate texts={['one', 'two']} rotationInterval={1000} />);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByText('two', { selector: '.sr-only' })).toBeInTheDocument();
    vi.useRealTimers();
  });
});
