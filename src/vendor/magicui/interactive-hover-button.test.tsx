// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InteractiveHoverButton } from './interactive-hover-button';

describe('Magic UI/InteractiveHoverButton (vendored, unmodified)', () => {
  it('renders the label in both the resting and hover layers', () => {
    render(<InteractiveHoverButton>Get Started</InteractiveHoverButton>);
    expect(screen.getAllByText('Get Started')).toHaveLength(2);
  });

  it('renders a button with the base group/rounded utilities', () => {
    render(<InteractiveHoverButton>Go</InteractiveHoverButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('group');
    expect(button).toHaveClass('rounded-full');
  });

  it('fires onClick', () => {
    const onClick = vi.fn();
    render(<InteractiveHoverButton onClick={onClick}>Go</InteractiveHoverButton>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards native button attributes and merges className', () => {
    render(
      <InteractiveHoverButton className='btn-x' disabled type='submit'>
        Go
      </InteractiveHoverButton>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('btn-x');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('type', 'submit');
  });
});
