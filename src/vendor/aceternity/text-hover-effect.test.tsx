// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextHoverEffect } from './text-hover-effect';

describe('Aceternity/TextHoverEffect (vendored, unmodified)', () => {
  it('draws its text as svg', () => {
    const { container } = render(<TextHoverEffect text='ZX' />);
    const texts = [...container.querySelectorAll('text')].map((t) => t.textContent);
    expect(texts).toContain('ZX');
  });

  it('follows the pointer without throwing', () => {
    const { container } = render(<TextHoverEffect text='ZX' />);
    const svg = container.querySelector('svg') as SVGSVGElement;
    expect(() => {
      fireEvent.mouseEnter(svg);
      fireEvent.mouseMove(svg, { clientX: 5, clientY: 5 });
      fireEvent.mouseLeave(svg);
    }).not.toThrow();
  });
});
