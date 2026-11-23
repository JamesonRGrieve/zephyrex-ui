// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ShinyButton } from './shiny-button';

describe('Magic UI/ShinyButton (vendored, unmodified)', () => {
  it('renders its label inside a button', () => {
    render(<ShinyButton>Shine</ShinyButton>);
    expect(screen.getByRole('button', { name: 'Shine' })).toBeInTheDocument();
  });

  it('calls onClick when pressed', async () => {
    const onClick = vi.fn();
    render(<ShinyButton onClick={onClick}>Shine</ShinyButton>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('merges a custom className', () => {
    render(<ShinyButton className='shiny-x'>Shine</ShinyButton>);
    expect(screen.getByRole('button')).toHaveClass('shiny-x', 'rounded-lg');
  });

  it('forwards the ref to the button element', () => {
    let node: HTMLButtonElement | null = null;
    render(
      <ShinyButton
        ref={(el) => {
          node = el;
        }}
      >
        Shine
      </ShinyButton>,
    );
    expect(node).toBeInstanceOf(HTMLButtonElement);
  });
});
