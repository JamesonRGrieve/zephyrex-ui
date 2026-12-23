// SPDX-License-Identifier: AGPL-3.0-or-later
// The dither field draws through a shared WebGL2 context, which happy-dom lacks, so these
// tests cover the element and its CSS dot fallback. The shader is validated in Storybook.
import { act, render } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { DITHER_PATTERNS, Dither } from './dither';

const field = (c: HTMLElement) => c.querySelector('[data-slot="dither"]') as HTMLElement;

describe('Magic UI/Dither (vendored, unmodified)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
  });

  it('lists its seventeen built-in patterns', () => {
    expect(DITHER_PATTERNS).toHaveLength(17);
    expect(DITHER_PATTERNS).toContain('horizon');
    expect(DITHER_PATTERNS).toContain('veil');
  });

  it('is a decorative overlay that waits, undrawn, until it is near the viewport', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<Dither ref={ref} className='extra' style={{ color: 'red' }} />);
    const el = field(container);
    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute('aria-hidden', 'true');
    expect(el).toHaveClass('pointer-events-none', 'absolute', 'extra');
    expect(el).toHaveAttribute('data-state', 'pending');
    expect(el.style.color).toBe('red');
    expect(el.style.backgroundImage).toBe('');
  });

  it('falls back to a CSS dot screen in its colour when WebGL2 is unavailable', () => {
    stubIntersectionObserver();
    const { container } = render(<Dither colors='#ff0000' dotSize={2} intensity={0.5} style={{ color: 'red' }} />);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    const el = field(container);
    expect(el).toHaveAttribute('data-state', 'fallback');
    expect(el.getAttribute('style')).toContain('#ff0000');
    expect(el.style.backgroundSize).toBe('6px 6px');
    expect(el.style.opacity).toBe('0.5');
    // the caller's own style survives the fallback
    expect(el.style.color).toBe('red');
  });

  it('paints a palette pattern fallback over its own ground colour', () => {
    stubIntersectionObserver();
    const { container } = render(<Dither pattern='sunset' />);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    const el = field(container);
    expect(el).toHaveAttribute('data-state', 'fallback');
    expect(el.style.backgroundColor).not.toBe('');
    // happy-dom has no `maskImage` property, so read the declaration by name.
    expect(el.style.getPropertyValue('mask-image')).toBe('');
  });

  it('caps the fallback opacity at full', () => {
    stubIntersectionObserver();
    const { container } = render(<Dither intensity={3} />);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(field(container).style.opacity).toBe('1');
  });
});
