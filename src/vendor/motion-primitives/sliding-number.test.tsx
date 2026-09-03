// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SlidingNumber } from './sliding-number';

describe('Motion Primitives/SlidingNumber (vendored, unmodified)', () => {
  it('renders one animated digit column per integer digit', () => {
    const { container } = render(<SlidingNumber value={42} />);
    expect(container.querySelectorAll('.tabular-nums')).toHaveLength(2);
  });

  it('pads a single-digit value to two columns when padStart is set', () => {
    const { container } = render(<SlidingNumber value={7} padStart />);
    expect(container.querySelectorAll('.tabular-nums')).toHaveLength(2);
  });

  it('prefixes negative values with a minus sign', () => {
    const { container } = render(<SlidingNumber value={-3} />);
    expect(container.textContent?.startsWith('-')).toBe(true);
  });

  it('renders a decimal separator for fractional values', () => {
    const { container } = render(<SlidingNumber value={3.5} decimalSeparator=',' />);
    // integer column + decimal column
    expect(container.querySelectorAll('.tabular-nums')).toHaveLength(2);
    expect(container.textContent).toContain(',');
  });
});
