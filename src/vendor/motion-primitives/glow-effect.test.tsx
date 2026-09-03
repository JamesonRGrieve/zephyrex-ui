// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GlowEffect } from './glow-effect';

describe('Motion Primitives/GlowEffect (vendored, unmodified)', () => {
  it('maps the blur preset to a tailwind blur utility', () => {
    const { container } = render(<GlowEffect blur='medium' />);
    expect(container.firstChild).toHaveClass('blur-md');
  });

  it('maps a numeric blur to an arbitrary-value utility', () => {
    const { container } = render(<GlowEffect blur={12} />);
    expect(container.firstChild).toHaveClass('blur-[12px]');
  });

  it('exposes the scale as a CSS custom property', () => {
    const { container } = render(<GlowEffect scale={1.25} />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.getPropertyValue('--scale')).toBe('1.25');
  });

  it('merges a custom className while keeping the overlay base classes', () => {
    const { container } = render(<GlowEffect className='rounded-2xl' />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass('rounded-2xl', 'pointer-events-none', 'absolute');
  });
});
