// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LineShadowText } from './line-shadow-text';

describe('Magic UI/LineShadowText (vendored, unmodified)', () => {
  it('renders its text and mirrors it into the data-text attribute', () => {
    render(<LineShadowText>Shadow</LineShadowText>);
    const el = screen.getByText('Shadow');
    expect(el).toHaveAttribute('data-text', 'Shadow');
  });

  it('exposes the shadow color as a CSS custom property', () => {
    render(<LineShadowText shadowColor='#6d28d9'>x</LineShadowText>);
    const el = screen.getByText('x');
    expect(el.style.getPropertyValue('--shadow-color')).toBe('#6d28d9');
  });

  it('defaults to a span and honors the `as` prop', () => {
    const { container: span } = render(<LineShadowText>x</LineShadowText>);
    const { container: h1 } = render(<LineShadowText as='h1'>x</LineShadowText>);
    expect(span.firstElementChild?.tagName).toBe('SPAN');
    expect(h1.firstElementChild?.tagName).toBe('H1');
  });

  it('applies the line-shadow animation utility and merges className', () => {
    render(<LineShadowText className='shadow-x'>x</LineShadowText>);
    const el = screen.getByText('x');
    expect(el).toHaveClass('after:animate-line-shadow');
    expect(el).toHaveClass('shadow-x');
  });
});
