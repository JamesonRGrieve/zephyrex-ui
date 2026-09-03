// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NumberTicker } from './number-ticker';

describe('Magic UI/NumberTicker (vendored, unmodified)', () => {
  it('renders a span seeded with the start value', () => {
    render(<NumberTicker value={1000} startValue={7} data-testid='nt' />);
    const span = screen.getByTestId('nt');
    expect(span.tagName).toBe('SPAN');
    expect(span).toHaveTextContent('7');
  });

  it('applies tabular-nums styling and forwards className', () => {
    render(<NumberTicker value={5} className='text-primary' data-testid='nt' />);
    const span = screen.getByTestId('nt');
    expect(span).toHaveClass('tabular-nums');
    expect(span).toHaveClass('text-primary');
  });
});
