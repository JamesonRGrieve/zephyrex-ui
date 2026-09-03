// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SpinningText } from './spinning-text';

describe('Motion Primitives/SpinningText (vendored, unmodified)', () => {
  it('exposes the full text to assistive tech via an sr-only span', () => {
    const { container } = render(<SpinningText>ORBIT</SpinningText>);
    expect(container.querySelector('.sr-only')).toHaveTextContent('ORBIT');
  });

  it('renders one aria-hidden span per character', () => {
    const { container } = render(<SpinningText>ORBIT</SpinningText>);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(5);
  });

  it('encodes layout via per-letter CSS custom properties', () => {
    const { container } = render(
      <SpinningText radius={6} fontSize={2}>
        HI
      </SpinningText>,
    );
    const letter = container.querySelector('span[aria-hidden="true"]') as HTMLElement;
    expect(letter.style.getPropertyValue('--total')).toBe('2');
    expect(letter.style.getPropertyValue('--radius')).toBe('6');
    expect(letter.style.getPropertyValue('--index')).toBe('0');
  });
});
