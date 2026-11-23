// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MorphingText } from './morphing-text';

describe('Magic UI/MorphingText (vendored, unmodified)', () => {
  it('writes the current and next text into its two layers', () => {
    const { container } = render(<MorphingText texts={['one', 'two', 'three']} />);
    const [first, second] = [...container.querySelectorAll('span')];
    expect(first?.textContent).toBe('one');
    expect(second?.textContent).toBe('two');
  });

  it('ships the threshold svg filter it relies on', () => {
    const { container } = render(<MorphingText texts={['a', 'b']} />);
    expect(container.querySelector('filter#threshold')).not.toBeNull();
  });

  it('merges a className onto the root', () => {
    const { container } = render(<MorphingText texts={['a']} className='morph-x' />);
    expect(container.firstElementChild).toHaveClass('morph-x');
  });

  it('cancels its animation frame on unmount', () => {
    const cancel = vi.spyOn(window, 'cancelAnimationFrame');
    const { unmount } = render(<MorphingText texts={['a', 'b']} />);
    unmount();
    expect(cancel).toHaveBeenCalled();
    cancel.mockRestore();
  });
});
