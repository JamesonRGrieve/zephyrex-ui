// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HyperText } from './hyper-text';

describe('Magic UI/HyperText (vendored, unmodified)', () => {
  // Fake timers keep the scramble loop from starting so we can assert the
  // stable, pre-animation DOM deterministically.
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the initial text uppercased, one span per character', () => {
    const { container } = render(<HyperText>Scramble</HyperText>);
    const root = container.firstElementChild as HTMLElement;
    expect(root.textContent).toBe('SCRAMBLE');
    expect(root.querySelectorAll('span')).toHaveLength('Scramble'.length);
  });

  it('renders a div root by default', () => {
    const { container } = render(<HyperText>Abc</HyperText>);
    expect(container.firstElementChild?.tagName).toBe('DIV');
  });

  it('renders the element chosen by the `as` prop', () => {
    const { container } = render(<HyperText as='h1'>Abc</HyperText>);
    expect(container.firstElementChild?.tagName).toBe('H1');
  });

  it('merges a custom className onto the root', () => {
    const { container } = render(<HyperText className='hyper-x'>Abc</HyperText>);
    expect(container.firstElementChild).toHaveClass('hyper-x');
    expect(container.firstElementChild).toHaveClass('overflow-hidden');
  });

  it('does not throw when hovered to trigger the scramble', () => {
    const { container } = render(<HyperText>Abc</HyperText>);
    expect(() => fireEvent.mouseEnter(container.firstElementChild as HTMLElement)).not.toThrow();
  });
});
