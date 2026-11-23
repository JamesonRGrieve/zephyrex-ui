// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Letter3DSwap from './letter-3d-swap';

describe('Fancy/Letter3DSwap (vendored, unmodified)', () => {
  it('keeps the text for screen readers', () => {
    render(<Letter3DSwap>swap it</Letter3DSwap>);
    expect(screen.getByText('swap it')).toHaveClass('sr-only');
  });

  it('applies the face class names and survives hover', () => {
    const { container } = render(
      <Letter3DSwap mainClassName='main-x' frontFaceClassName='front-x' secondFaceClassName='back-x'>
        ab
      </Letter3DSwap>,
    );
    expect(container.querySelector('.main-x')).not.toBeNull();
    expect(container.querySelectorAll('.front-x')).toHaveLength(2);
    expect(container.querySelectorAll('.back-x')).toHaveLength(2);
    expect(() => fireEvent.mouseEnter(container.querySelector('.main-x') as HTMLElement)).not.toThrow();
  });
});
