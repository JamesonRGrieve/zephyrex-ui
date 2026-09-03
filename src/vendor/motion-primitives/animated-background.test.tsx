// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedBackground } from './animated-background';

function Basic() {
  return (
    <AnimatedBackground className='bg-muted'>
      <button data-id='a' type='button'>
        Alpha
      </button>
      <button data-id='b' type='button'>
        Beta
      </button>
    </AnimatedBackground>
  );
}

describe('Motion Primitives/AnimatedBackground (vendored, unmodified)', () => {
  it('renders each child and defaults every item to unchecked', () => {
    render(<Basic />);
    const alpha = screen.getByText('Alpha').closest('button');
    const beta = screen.getByText('Beta').closest('button');
    expect(alpha).toHaveAttribute('data-checked', 'false');
    expect(beta).toHaveAttribute('data-checked', 'false');
  });

  it('marks the clicked child as checked', () => {
    render(<Basic />);
    const alpha = screen.getByText('Alpha').closest('button') as HTMLElement;
    fireEvent.click(alpha);
    expect(alpha).toHaveAttribute('data-checked', 'true');
    expect(screen.getByText('Beta').closest('button')).toHaveAttribute('data-checked', 'false');
  });

  it('merges the relative inline-flex layout class onto children', () => {
    render(<Basic />);
    expect(screen.getByText('Alpha').closest('button')).toHaveClass('relative', 'inline-flex');
  });
});
