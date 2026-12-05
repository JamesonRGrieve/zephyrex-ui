// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DefaultEyebrow, { NeumorphEyebrow } from './neumorph-eyebrow';

describe('Cult UI/NeumorphEyebrow (vendored, unmodified)', () => {
  it('renders the default intent', () => {
    render(<NeumorphEyebrow>Hello</NeumorphEyebrow>);
    expect(screen.getByText('Hello')).toHaveClass('bg-[#FBFAF9]', 'rounded-full');
  });

  it('applies the primary and secondary intents and a custom class', () => {
    const { rerender } = render(<NeumorphEyebrow intent='primary' className='mt-4'>Tag</NeumorphEyebrow>);
    expect(screen.getByText('Tag')).toHaveClass('bg-blue-50', 'mt-4');
    rerender(<NeumorphEyebrow intent='secondary'>Tag</NeumorphEyebrow>);
    expect(screen.getByText('Tag')).toHaveClass('bg-green-50');
  });

  it('exports the same component as default', () => {
    expect(DefaultEyebrow).toBe(NeumorphEyebrow);
  });
});
