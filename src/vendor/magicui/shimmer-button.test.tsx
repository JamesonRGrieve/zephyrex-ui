// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ShimmerButton } from './shimmer-button';

describe('Magic UI/ShimmerButton (vendored, unmodified)', () => {
  it('renders its label inside a button', () => {
    render(<ShimmerButton>Go</ShimmerButton>);
    expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
  });

  it('publishes the shimmer settings as CSS custom properties', () => {
    render(
      <ShimmerButton shimmerColor='#123456' shimmerDuration='5s' borderRadius='4px' background='#000'>
        Go
      </ShimmerButton>,
    );
    const style = screen.getByRole('button').style;
    expect(style.getPropertyValue('--shimmer-color')).toBe('#123456');
    expect(style.getPropertyValue('--speed')).toBe('5s');
    expect(style.getPropertyValue('--radius')).toBe('4px');
    expect(style.getPropertyValue('--bg')).toBe('#000');
  });

  it('calls onClick and respects disabled', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<ShimmerButton onClick={onClick}>Go</ShimmerButton>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
    rerender(
      <ShimmerButton onClick={onClick} disabled>
        Go
      </ShimmerButton>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('forwards the ref to the button element', () => {
    let node: HTMLButtonElement | null = null;
    render(
      <ShimmerButton
        ref={(el) => {
          node = el;
        }}
      >
        Go
      </ShimmerButton>,
    );
    expect(node).toBeInstanceOf(HTMLButtonElement);
  });
});
