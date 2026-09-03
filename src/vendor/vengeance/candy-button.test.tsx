// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CandyButton } from './candy-button';

describe('Vengeance UI/CandyButton (vendored, unmodified)', () => {
  it('renders the default label', () => {
    render(<CandyButton />);
    expect(screen.getByRole('button', { name: 'Candy Button' })).toBeInTheDocument();
  });

  it('renders custom children', () => {
    render(<CandyButton>Buy now</CandyButton>);
    expect(screen.getByRole('button', { name: 'Buy now' })).toBeInTheDocument();
  });

  it('fires onClick', () => {
    const onClick = vi.fn();
    render(<CandyButton onClick={onClick}>Tap</CandyButton>);
    fireEvent.click(screen.getByRole('button', { name: 'Tap' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not fire onClick while disabled', () => {
    const onClick = vi.fn();
    render(
      <CandyButton disabled onClick={onClick}>
        Nope
      </CandyButton>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Nope' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('merges a custom className onto the button', () => {
    render(<CandyButton className='mt-4'>Styled</CandyButton>);
    expect(screen.getByRole('button', { name: 'Styled' })).toHaveClass('mt-4');
  });
});
