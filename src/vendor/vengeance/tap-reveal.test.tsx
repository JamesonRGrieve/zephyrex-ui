// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  restoreStubs,
  stubAnimationFrame,
  stubCanvas,
  stubIntersectionObserver,
  stubResizeObserver,
} from '../../../tests/vendor-stubs';
import { TapReveal } from './tap-reveal';

const card = () => document.querySelector('[data-state]') as HTMLElement;
const content = () => screen.getByText('Secret note').parentElement as HTMLElement;
const hideButton = () => screen.getByLabelText('Hide again');

describe('Vengeance UI/TapReveal (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubCanvas();
    stubAnimationFrame();
    stubIntersectionObserver();
    stubResizeObserver(320, 160);
  });
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
  });

  it('starts sealed: a focusable button labelled by its chip, with the content hidden', () => {
    render(
      <TapReveal className='extra'>
        <p>Secret note</p>
      </TapReveal>,
    );
    const sealed = screen.getByRole('button', { name: 'Tap to reveal' });
    expect(sealed).toBe(card());
    expect(sealed).toHaveAttribute('data-state', 'sealed');
    expect(sealed).toHaveAttribute('tabindex', '0');
    expect(sealed).toHaveClass('extra', 'cursor-pointer');
    expect(content()).toHaveClass('invisible');
    expect(hideButton()).toHaveAttribute('tabindex', '-1');
  });

  it('reveals on a tap, then the hide button seals it again', () => {
    const onRevealedChange = vi.fn();
    const onClick = vi.fn();
    render(
      <TapReveal onRevealedChange={onRevealedChange} onClick={onClick}>
        <p>Secret note</p>
      </TapReveal>,
    );
    fireEvent.click(card(), { detail: 1, clientX: 40, clientY: 40 });
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onRevealedChange).toHaveBeenLastCalledWith(true);
    expect(card()).toHaveAttribute('data-state', 'revealed');
    expect(card()).not.toHaveAttribute('role');
    expect(card()).toHaveAttribute('tabindex', '-1');
    expect(content()).not.toHaveClass('invisible');
    expect(hideButton()).toHaveAttribute('tabindex', '0');

    fireEvent.click(hideButton());
    // the hide click does not bubble up to the card
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onRevealedChange).toHaveBeenLastCalledWith(false);
    expect(card()).toHaveAttribute('data-state', 'sealed');
    act(() => {
      vi.advanceTimersByTime(16);
    });
    expect(document.activeElement).toBe(card());
  });

  it('reveals from the keyboard with Enter or Space only', () => {
    render(
      <TapReveal>
        <p>Secret note</p>
      </TapReveal>,
    );
    fireEvent.keyDown(card(), { key: 'a' });
    expect(card()).toHaveAttribute('data-state', 'sealed');
    fireEvent.keyDown(card(), { key: ' ' });
    expect(card()).toHaveAttribute('data-state', 'revealed');
  });

  it('honours a caller that prevents the default click', () => {
    render(
      <TapReveal onClick={(e) => e.preventDefault()}>
        <p>Secret note</p>
      </TapReveal>,
    );
    fireEvent.click(card(), { detail: 1 });
    expect(card()).toHaveAttribute('data-state', 'sealed');
  });

  it('follows a controlled revealed prop and only reports taps', () => {
    const onRevealedChange = vi.fn();
    const { rerender } = render(
      <TapReveal revealed={false} onRevealedChange={onRevealedChange}>
        <p>Secret note</p>
      </TapReveal>,
    );
    fireEvent.click(card(), { detail: 0 });
    expect(onRevealedChange).toHaveBeenCalledWith(true);
    expect(card()).toHaveAttribute('data-state', 'sealed');
    rerender(
      <TapReveal revealed onRevealedChange={onRevealedChange}>
        <p>Secret note</p>
      </TapReveal>,
    );
    expect(card()).toHaveAttribute('data-state', 'revealed');
  });

  it('can start revealed, without a hide button, under a custom label', () => {
    const { unmount } = render(
      <TapReveal defaultRevealed hideable={false}>
        <p>Secret note</p>
      </TapReveal>,
    );
    expect(card()).toHaveAttribute('data-state', 'revealed');
    expect(screen.queryByLabelText('Hide again')).toBeNull();
    unmount();
    render(
      <TapReveal label='Show answer'>
        <p>Secret note</p>
      </TapReveal>,
    );
    expect(screen.getByRole('button', { name: 'Show answer' })).toBeInTheDocument();
  });
});
