// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedGroup } from './animated-group';

describe('Motion Primitives/AnimatedGroup (vendored, unmodified)', () => {
  it('renders every child', () => {
    render(
      <AnimatedGroup>
        <span>Alpha</span>
        <span>Beta</span>
        <span>Gamma</span>
      </AnimatedGroup>,
    );
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    expect(screen.getByText('Gamma')).toBeInTheDocument();
  });

  it('applies the container className to the root element', () => {
    const { container } = render(
      <AnimatedGroup className='grid-cols-2'>
        <span>Only</span>
      </AnimatedGroup>,
    );
    expect(container.firstChild).toHaveClass('grid-cols-2');
  });

  it('wraps each child in its own item element', () => {
    const { container } = render(
      <AnimatedGroup>
        <span>A</span>
        <span>B</span>
      </AnimatedGroup>,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.children).toHaveLength(2);
  });

  it('honors the `as` element type for the root', () => {
    const { container } = render(
      <AnimatedGroup as='ul'>
        <li>Item</li>
      </AnimatedGroup>,
    );
    expect(container.querySelector('ul')).toBeTruthy();
  });
});
