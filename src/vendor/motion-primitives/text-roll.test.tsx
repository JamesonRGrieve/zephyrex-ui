// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextRoll } from './text-roll';

describe('Motion Primitives/TextRoll (vendored, unmodified)', () => {
  it('exposes the full text to assistive tech via an sr-only span', () => {
    const { container } = render(<TextRoll>Hi</TextRoll>);
    expect(container.querySelector('.sr-only')).toHaveTextContent('Hi');
  });

  it('renders one aria-hidden letter wrapper per character', () => {
    const { container } = render(<TextRoll>Hi</TextRoll>);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(2);
  });

  it('applies the className to the root span', () => {
    const { container } = render(<TextRoll className='text-primary'>Hi</TextRoll>);
    expect(container.firstChild).toHaveClass('text-primary');
  });
});
