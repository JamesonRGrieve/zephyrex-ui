// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Text3DFlip from './text-3d-flip';

describe('Magic UI/Text3DFlip (vendored, unmodified)', () => {
  it('keeps the whole text for screen readers', () => {
    render(<Text3DFlip>flip me</Text3DFlip>);
    expect(screen.getByText('flip me')).toHaveClass('sr-only');
  });

  it('renders one flipping box per character, excluding spaces', () => {
    const { container } = render(<Text3DFlip>ab cd</Text3DFlip>);
    expect(container.querySelectorAll('.text-3d-flip-char')).toHaveLength(4);
  });

  it('extracts text from nested elements', () => {
    render(
      <Text3DFlip>
        <span>
          deep <b>text</b>
        </span>
      </Text3DFlip>,
    );
    expect(screen.getByText('deep text')).toHaveClass('sr-only');
  });

  it('applies the front and flip class names to each face', () => {
    const { container } = render(
      <Text3DFlip textClassName='front-x' flipTextClassName='back-x'>
        a
      </Text3DFlip>,
    );
    expect(container.querySelector('.front-x')?.textContent).toBe('a');
    expect(container.querySelector('.back-x')?.textContent).toBe('a');
  });

  it('renders as the requested element and survives a hover', () => {
    render(<Text3DFlip as='h2'>hover</Text3DFlip>);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(() => fireEvent.mouseEnter(heading)).not.toThrow();
  });
});
