// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { restoreStubs, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { Keyboard as AceternityKeyboard } from './keyboard';

beforeEach(() => {
  stubIntersectionObserver();
});
afterEach(() => {
  restoreStubs();
});

const escKey = () => screen.getAllByText('esc')[0].closest('button') as HTMLButtonElement;

describe('Aceternity/Keyboard (vendored, unmodified)', () => {
  it('renders a full keypad of buttons', () => {
    const { container } = render(<AceternityKeyboard className='kb-x' />);
    expect(container.firstElementChild).toHaveClass('kb-x');
    expect(screen.getAllByRole('button').length).toBeGreaterThan(60);
  });

  it('presses and releases a key under the pointer', () => {
    render(<AceternityKeyboard />);
    fireEvent.mouseDown(escKey());
    expect(escKey()).toHaveClass('scale-[0.98]');
    fireEvent.mouseUp(escKey());
    expect(escKey()).not.toHaveClass('scale-[0.98]');
    fireEvent.mouseDown(escKey());
    fireEvent.mouseLeave(escKey());
    expect(escKey()).not.toHaveClass('scale-[0.98]');
  });

  it('previews the last physical key once in view, but not space', async () => {
    render(<AceternityKeyboard showPreview />);
    const before = screen.getAllByText('esc').length;
    await waitFor(() => {
      fireEvent.keyDown(document, { code: 'Escape' });
      expect(screen.getAllByText('esc').length).toBe(before + 1);
    });
    fireEvent.keyUp(document, { code: 'Escape' });
    fireEvent.keyDown(document, { code: 'Space' });
    await waitFor(() => expect(screen.getAllByText('esc').length).toBe(before));
  });
});
