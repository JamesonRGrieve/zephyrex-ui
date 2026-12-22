// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { LineHoverLink, type LineHoverVariant } from './line-hover-link';

describe('Vengeance UI/LineHoverLink (vendored, unmodified)', () => {
  it('defaults to the slide variant with its text as direct content', () => {
    render(<LineHoverLink href='/about'>About</LineHoverLink>);
    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveAttribute('href', '/about');
    expect(link).toHaveClass('link-hover', 'link-hover--slide');
    expect(link.querySelector('span')).toBeNull();
    expect(link.querySelector('svg')).toBeNull();
  });

  it.each<[LineHoverVariant, boolean]>([
    ['double', false],
    ['grow', false],
    ['fade', false],
    ['pulse', false],
    ['swap', false],
    ['sweep', false],
    ['strike', true],
    ['bounce', true],
  ])('renders the %s variant (text wrapped: %s)', (variant, wrapped) => {
    render(
      <LineHoverLink href='#' variant={variant}>
        Docs
      </LineHoverLink>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveClass(`link-hover--${variant}`);
    expect(link.querySelector('span') !== null).toBe(wrapped);
  });

  it.each(['arc', 'scribble'] as const)('draws the %s stroke graphic under wrapped text', (variant) => {
    render(
      <LineHoverLink href='#' variant={variant}>
        Docs
      </LineHoverLink>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link.querySelector('span')).toHaveTextContent('Docs');
    const graphic = link.querySelector(`svg.link-hover__graphic--${variant}`);
    expect(graphic).not.toBeNull();
    expect(graphic?.querySelector('path')).toHaveAttribute('pathLength', '1');
  });

  it('forwards its ref, classes and anchor props, and ships a reduced-motion rule', () => {
    const ref = createRef<HTMLAnchorElement>();
    const { container } = render(
      <LineHoverLink ref={ref} href='/x' target='_blank' rel='noreferrer' className='extra'>
        Out
      </LineHoverLink>,
    );
    const link = screen.getByRole('link', { name: 'Out' });
    expect(ref.current).toBe(link);
    expect(link).toHaveClass('extra');
    expect(link).toHaveAttribute('target', '_blank');
    expect(container.querySelector('style')?.textContent).toContain('@media (prefers-reduced-motion: reduce)');
  });
});
