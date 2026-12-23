// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InteractiveKeyboard } from './interactive-keyboard';

const keyCap = (text: string) => screen.getByText(text).closest('button') as HTMLButtonElement;
const board = (c: HTMLElement) => c.querySelector('.interactive-keyboard-wrapper') as HTMLElement;

describe('Vengeance UI/InteractiveKeyboard (vendored, unmodified)', () => {
  it('lays out a full keyboard of real buttons', () => {
    const { container } = render(<InteractiveKeyboard className='extra' />);
    expect(board(container)).toHaveClass('extra');
    expect(container.querySelectorAll('button[type="button"]').length).toBeGreaterThan(100);
    expect(keyCap('esc')).toBeInTheDocument();
    expect(keyCap('return')).toBeInTheDocument();
    expect(screen.getAllByText('shift')).toHaveLength(2);
  });

  it('reports clicked keys and toggles the caps lock light', () => {
    const onKeyClick = vi.fn();
    render(<InteractiveKeyboard onKeyClick={onKeyClick} />);
    fireEvent.click(keyCap('Q'));
    expect(onKeyClick).toHaveBeenLastCalledWith('q');
    const caps = keyCap('caps lock');
    expect(caps).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(caps);
    expect(caps).toHaveAttribute('aria-pressed', 'true');
    expect(onKeyClick).toHaveBeenLastCalledWith('caps lock');
    fireEvent.click(caps);
    expect(caps).toHaveAttribute('aria-pressed', 'false');
  });

  it('mirrors the physical keyboard only while the pointer is over it', () => {
    const onKeyPress = vi.fn();
    const { container } = render(<InteractiveKeyboard onKeyPress={onKeyPress} />);
    fireEvent.keyDown(window, { code: 'KeyA' });
    expect(onKeyPress).not.toHaveBeenCalled();
    expect(keyCap('A')).not.toHaveAttribute('data-pressed');

    fireEvent.pointerEnter(board(container));
    fireEvent.keyDown(window, { code: 'KeyA' });
    expect(onKeyPress).toHaveBeenLastCalledWith('a');
    expect(keyCap('A')).toHaveAttribute('data-pressed');
    fireEvent.keyUp(window, { code: 'KeyA' });
    expect(keyCap('A')).not.toHaveAttribute('data-pressed');

    // a held key does not repeat the callback
    fireEvent.keyDown(window, { code: 'KeyS', repeat: true });
    expect(onKeyPress).toHaveBeenCalledTimes(1);
    // unmapped codes are ignored
    fireEvent.keyDown(window, { code: 'IntlRo' });
    expect(onKeyPress).toHaveBeenCalledTimes(1);
  });

  it('lights both caps of a key name that appears twice', () => {
    const { container } = render(<InteractiveKeyboard />);
    fireEvent.pointerEnter(board(container));
    fireEvent.keyDown(window, { code: 'ShiftRight' });
    const shifts = screen.getAllByText('shift').map((s) => s.closest('button'));
    expect(shifts.every((b) => b?.hasAttribute('data-pressed') === true)).toBe(true);
  });

  it('stops the page scrolling for navigation keys while hovered', () => {
    const { container } = render(<InteractiveKeyboard />);
    fireEvent.pointerEnter(board(container));
    const space = new KeyboardEvent('keydown', { code: 'Space', cancelable: true });
    window.dispatchEvent(space);
    expect(space.defaultPrevented).toBe(true);
    const letter = new KeyboardEvent('keydown', { code: 'KeyB', cancelable: true });
    window.dispatchEvent(letter);
    expect(letter.defaultPrevented).toBe(false);
  });

  it('leaves typing in form fields alone', () => {
    const onKeyPress = vi.fn();
    const { container } = render(
      <>
        <input aria-label='Name' />
        <InteractiveKeyboard onKeyPress={onKeyPress} />
      </>,
    );
    fireEvent.pointerEnter(board(container));
    fireEvent.keyDown(screen.getByLabelText('Name'), { code: 'KeyA' });
    expect(onKeyPress).not.toHaveBeenCalled();
  });

  it('releases every key when the pointer leaves, the window blurs, or command is released', () => {
    const onPointerLeave = vi.fn();
    const { container } = render(<InteractiveKeyboard onPointerLeave={onPointerLeave} />);
    const kb = board(container);
    const pressed = () => container.querySelectorAll('[data-pressed]').length;

    fireEvent.pointerEnter(kb);
    fireEvent.keyDown(window, { code: 'KeyA' });
    fireEvent.keyDown(window, { code: 'KeyD' });
    expect(pressed()).toBe(2);
    fireEvent.pointerLeave(kb);
    expect(pressed()).toBe(0);
    expect(onPointerLeave).toHaveBeenCalled();

    fireEvent.pointerEnter(kb);
    fireEvent.keyDown(window, { code: 'KeyA' });
    fireEvent.blur(window);
    expect(pressed()).toBe(0);

    fireEvent.keyDown(window, { code: 'KeyA' });
    fireEvent.keyDown(window, { code: 'MetaLeft' });
    fireEvent.keyUp(window, { code: 'MetaLeft' });
    expect(pressed()).toBe(0);
  });
});
