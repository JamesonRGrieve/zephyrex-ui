// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppleKeyboard } from './apple-keyboard';

const keyWith = (text: string) => screen.getByText(text, { exact: true }).closest('button') as HTMLButtonElement;

describe('Cult UI/AppleKeyboard (vendored, unmodified)', () => {
  it('lays out a full Magic Keyboard of plain buttons', () => {
    render(<AppleKeyboard />);
    const keys = screen.getAllByRole('button');
    expect(keys).toHaveLength(77);
    expect(keys.every((key) => key.getAttribute('type') === 'button')).toBe(true);
    for (let f = 1; f <= 12; f += 1) {
      expect(keyWith(`F${f}`)).toHaveClass('w-10');
    }
  });

  it('shows shifted symbols above the digits and labels the modifiers', () => {
    render(<AppleKeyboard />);
    expect(keyWith('7')).toHaveTextContent('&7');
    expect(keyWith('/')).toHaveTextContent('?/');
    expect(screen.getAllByText('command')).toHaveLength(2);
    expect(screen.getAllByText('shift')).toHaveLength(2);
    expect(keyWith('esc')).toHaveClass('rounded-tl-xl', 'w-[60px]');
    expect(keyWith('return')).toBeInTheDocument();
    expect(keyWith('caps lock')).toBeInTheDocument();
  });
});
