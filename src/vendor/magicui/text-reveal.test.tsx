// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TextReveal } from './text-reveal';

describe('Magic UI/TextReveal (vendored, unmodified)', () => {
  it('renders every word twice: a faint copy and the revealing copy', () => {
    const { container } = render(<TextReveal>one two three</TextReveal>);
    expect(container.querySelectorAll('.opacity-30')).toHaveLength(3);
    expect(container.textContent).toBe('oneonetwotwothreethree');
  });

  it('gives the section the tall scroll track and merges a className', () => {
    const { container } = render(<TextReveal className='reveal-x'>hi there</TextReveal>);
    expect(container.firstElementChild).toHaveClass('h-[200vh]', 'reveal-x');
  });

  it('rejects non-string children', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    // @ts-expect-error children must be a string; this checks the runtime guard
    expect(() => render(<TextReveal>{<b>bold</b>}</TextReveal>)).toThrow('children must be a string');
    spy.mockRestore();
  });
});
