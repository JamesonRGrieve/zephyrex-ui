// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import ScrollAndSwapText from './scroll-and-swap-text';

const Harness = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref}>
      <ScrollAndSwapText containerRef={ref} className={className}>
        swap
      </ScrollAndSwapText>
    </div>
  );
};

describe('Fancy/ScrollAndSwapText (vendored, unmodified)', () => {
  it('shows one readable copy and hides the two decorative ones', () => {
    const { container } = render(<Harness />);
    expect(screen.getAllByText('swap')).toHaveLength(3);
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2);
  });

  it('merges a className', () => {
    const { container } = render(<Harness className='swap-x' />);
    expect(container.querySelector('.swap-x')).not.toBeNull();
  });
});
