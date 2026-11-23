// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AnimatedList, AnimatedListItem } from './animated-list';

describe('Magic UI/AnimatedList (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders only the first item on mount', () => {
    render(
      <AnimatedList delay={500}>
        <span>one</span>
        <span>two</span>
        <span>three</span>
      </AnimatedList>,
    );
    expect(screen.getByText('one')).toBeInTheDocument();
    expect(screen.queryByText('two')).not.toBeInTheDocument();
  });

  it('reveals additional items as the delay elapses', () => {
    render(
      <AnimatedList delay={500}>
        <span>alpha</span>
        <span>beta</span>
      </AnimatedList>,
    );
    expect(screen.queryByText('beta')).not.toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByText('beta')).toBeInTheDocument();
  });

  it('lays out its container as a centered column and merges className', () => {
    const { container } = render(
      <AnimatedList className='list-x'>
        <span>solo</span>
      </AnimatedList>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('flex-col');
    expect(root).toHaveClass('list-x');
  });

  it('AnimatedListItem wraps children in a full-width element', () => {
    const { container } = render(
      <AnimatedListItem>
        <span>wrapped</span>
      </AnimatedListItem>,
    );
    expect(screen.getByText('wrapped')).toBeInTheDocument();
    expect(container.querySelector('.w-full')).not.toBeNull();
  });
});
