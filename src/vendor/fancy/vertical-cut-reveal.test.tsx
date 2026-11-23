// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import VerticalCutReveal, { type VerticalCutRevealRef } from './vertical-cut-reveal';

describe('Fancy/VerticalCutReveal (vendored, unmodified)', () => {
  it('keeps the whole text for screen readers', () => {
    render(<VerticalCutReveal>two words</VerticalCutReveal>);
    expect(screen.getByText('two words')).toHaveClass('sr-only');
  });

  it('splits into hidden segments by word or character', () => {
    const words = render(<VerticalCutReveal splitBy='words'>a b c</VerticalCutReveal>);
    const wordSegs = words.container.querySelectorAll('[aria-hidden="true"]').length;
    const chars = render(<VerticalCutReveal splitBy='characters'>abc</VerticalCutReveal>);
    expect(wordSegs).toBeGreaterThan(0);
    expect(chars.container.textContent).toContain('abc');
  });

  it('exposes start and reset through its ref, and reports start', () => {
    const ref = createRef<VerticalCutRevealRef>();
    const onStart = vi.fn();
    render(
      <VerticalCutReveal ref={ref} autoStart={false} onStart={onStart}>
        hi
      </VerticalCutReveal>,
    );
    expect(typeof ref.current?.startAnimation).toBe('function');
    ref.current?.startAnimation();
    expect(onStart).toHaveBeenCalled();
    expect(() => ref.current?.reset()).not.toThrow();
  });
});
