// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { RainbowButton } from './rainbow-button';

describe('Magic UI/RainbowButton (vendored, unmodified)', () => {
  it('renders a button with the data-slot attribute', () => {
    render(<RainbowButton>Go</RainbowButton>);
    expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute('data-slot', 'button');
  });

  it('calls onClick when pressed', async () => {
    const onClick = vi.fn();
    render(<RainbowButton onClick={onClick}>Go</RainbowButton>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not fire onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <RainbowButton disabled onClick={onClick}>
        Go
      </RainbowButton>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('applies size variant classes', () => {
    render(<RainbowButton size='lg'>Go</RainbowButton>);
    expect(screen.getByRole('button')).toHaveClass('h-11');
  });

  it('renders its child element instead of a button when asChild is set', () => {
    render(
      <RainbowButton asChild>
        <a href='/x'>Link</a>
      </RainbowButton>,
    );
    expect(screen.getByRole('link', { name: 'Link' })).toHaveAttribute('data-slot', 'button');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('forwards the ref to the button', () => {
    let node: HTMLButtonElement | null = null;
    render(
      <RainbowButton
        ref={(el) => {
          node = el;
        }}
      >
        Go
      </RainbowButton>,
    );
    expect(node).toBeInstanceOf(HTMLButtonElement);
  });
});
