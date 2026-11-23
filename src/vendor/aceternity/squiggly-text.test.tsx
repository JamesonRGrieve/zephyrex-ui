// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SquigglyText } from './squiggly-text';

describe('Aceternity/SquigglyText (vendored, unmodified)', () => {
  it('renders its text through an svg turbulence filter', () => {
    const { container } = render(<SquigglyText className='sq-x'>wobble</SquigglyText>);
    expect(screen.getByText('wobble')).toHaveClass('sq-x');
    expect(container.querySelector('feTurbulence')).not.toBeNull();
  });

  it('renders as a div when asked', () => {
    render(<SquigglyText as='div'>block</SquigglyText>);
    expect(screen.getByText('block').tagName).toBe('DIV');
  });
});
