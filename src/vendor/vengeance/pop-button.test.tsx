// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PopButton } from './pop-button';

describe('Vengeance UI/PopButton (vendored, unmodified)', () => {
  it('falls back to its default label', () => {
    render(<PopButton />);
    expect(screen.getByRole('button', { name: 'Learn More' })).toBeInTheDocument();
  });

  it('forwards native button props, the click handler and extra classes', () => {
    const onClick = vi.fn();
    render(
      <PopButton type='submit' onClick={onClick} className='extra'>
        Buy
      </PopButton>,
    );
    const button = screen.getByRole('button', { name: 'Buy' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveClass('extra', 'uppercase');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire when disabled', () => {
    const onClick = vi.fn();
    render(
      <PopButton disabled onClick={onClick}>
        Off
      </PopButton>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Off' }));
    expect(onClick).not.toHaveBeenCalled();
  });
});
