// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SpinningText } from './spinning-text';

describe('Magic UI/SpinningText (vendored, unmodified)', () => {
  it('renders one hidden span per letter plus a trailing space', () => {
    const { container } = render(<SpinningText>abc</SpinningText>);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(4);
  });

  it('keeps the full text available to screen readers', () => {
    render(<SpinningText>spin me</SpinningText>);
    expect(screen.getByText('spin me')).toHaveClass('sr-only');
  });

  it('joins an array of strings', () => {
    render(<SpinningText>{['ab', 'cd']}</SpinningText>);
    expect(screen.getByText('abcd')).toBeInTheDocument();
  });

  it('places letters around the circle with index, total and radius', () => {
    const { container } = render(<SpinningText radius={8}>ab</SpinningText>);
    const second = container.querySelectorAll<HTMLElement>('span[aria-hidden="true"]')[1];
    expect(second?.style.getPropertyValue('--index')).toBe('1');
    expect(second?.style.getPropertyValue('--total')).toBe('3');
    expect(second?.style.getPropertyValue('--radius')).toBe('8');
  });

  it('rejects children that are not strings', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    // @ts-expect-error children must be strings; this checks the runtime guard
    expect(() => render(<SpinningText>{['a', 1]}</SpinningText>)).toThrow('must be strings');
    spy.mockRestore();
  });
});
