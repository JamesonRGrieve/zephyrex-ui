// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FlipText } from './flip-text';

describe('Vengeance UI/FlipText (vendored, unmodified)', () => {
  it('renders every character of a single word', () => {
    const { container } = render(<FlipText>Vengeance</FlipText>);
    expect(container).toHaveTextContent('Vengeance');
    // one span.flip-char per character
    expect(container.querySelectorAll('.flip-char')).toHaveLength('Vengeance'.length);
  });

  it('splits multiple words and preserves the spacing separator', () => {
    const { container } = render(<FlipText>flip me</FlipText>);
    expect(container.querySelectorAll('.word')).toHaveLength(2);
    expect(container.querySelector('.whitespace')).not.toBeNull();
  });

  it('threads the duration into a per-char CSS variable', () => {
    const { container } = render(<FlipText duration={3}>Hi</FlipText>);
    const firstChar = container.querySelector<HTMLElement>('.flip-char');
    expect(firstChar?.style.getPropertyValue('--flip-duration')).toBe('3s');
  });
});
