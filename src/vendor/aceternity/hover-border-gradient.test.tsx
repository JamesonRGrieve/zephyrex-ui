// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { HoverBorderGradient } from './hover-border-gradient';

describe('Aceternity/HoverBorderGradient (vendored, unmodified)', () => {
  it('renders a button by default and runs its onClick', async () => {
    const onClick = vi.fn();
    render(<HoverBorderGradient onClick={onClick}>Go</HoverBorderGradient>);
    await userEvent.click(screen.getByRole('button', { name: 'Go' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders as another element', () => {
    render(
      <HoverBorderGradient as='a' href='/x'>
        Link
      </HoverBorderGradient>,
    );
    expect(screen.getByRole('link', { name: 'Link' })).toHaveAttribute('href', '/x');
  });
});
