// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ScrollVelocityContainer, ScrollVelocityRow, wrap } from './scroll-based-velocity';

describe('Magic UI/ScrollBasedVelocity (vendored, unmodified)', () => {
  it('wrap keeps a value inside the range, including negatives', () => {
    expect(wrap(0, 10, 12)).toBe(2);
    expect(wrap(0, 10, -3)).toBe(7);
    expect(wrap(5, 10, 5)).toBe(5);
  });

  it('renders the row content, with only the first copy exposed to assistive technology', () => {
    const { container } = render(
      <ScrollVelocityRow>
        <span>ticker</span>
      </ScrollVelocityRow>,
    );
    expect(screen.getAllByText('ticker')[0]).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="false"]')).not.toBeNull();
  });

  it('renders rows inside a shared container', () => {
    render(
      <ScrollVelocityContainer className='svc-x' data-testid='svc'>
        <ScrollVelocityRow>
          <span>one</span>
        </ScrollVelocityRow>
        <ScrollVelocityRow direction={-1}>
          <span>two</span>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>,
    );
    expect(screen.getByTestId('svc')).toHaveClass('svc-x');
    expect(screen.getAllByText('one')[0]).toBeInTheDocument();
    expect(screen.getAllByText('two')[0]).toBeInTheDocument();
  });

  it('disconnects its observers on unmount', () => {
    const disconnect = vi.spyOn(ResizeObserver.prototype, 'disconnect');
    const { unmount } = render(
      <ScrollVelocityRow>
        <span>x</span>
      </ScrollVelocityRow>,
    );
    unmount();
    expect(disconnect).toHaveBeenCalled();
    disconnect.mockRestore();
  });
});
