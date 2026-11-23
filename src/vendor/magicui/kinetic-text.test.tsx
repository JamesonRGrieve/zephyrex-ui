// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { KineticText } from './kinetic-text';

describe('Magic UI/KineticText (vendored, unmodified)', () => {
  it('renders the full text in a screen-reader-only element', () => {
    render(<KineticText text='Kinetic' />);
    const srOnly = screen.getByText('Kinetic');
    expect(srOnly).toHaveClass('sr-only');
  });

  it('renders one aria-hidden span per character', () => {
    const { container } = render(<KineticText text='abcd' />);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(4);
  });

  it('defaults to an h1 root and honors the `as` prop', () => {
    const { container: h1 } = render(<KineticText text='x' />);
    const { container: p } = render(<KineticText text='x' as='p' />);
    expect(h1.firstElementChild?.tagName).toBe('H1');
    expect(p.firstElementChild?.tagName).toBe('P');
  });

  it('exposes the stroke-width CSS custom property', () => {
    const { container } = render(<KineticText text='x' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--text-stroke-width')).toBe('calc(1em * 125 / 6000)');
  });

  it('merges a custom className onto the root', () => {
    const { container } = render(<KineticText text='x' className='kinetic-x' />);
    expect(container.firstElementChild).toHaveClass('kinetic-x');
    expect(container.firstElementChild).toHaveClass('flex-wrap');
  });
});
