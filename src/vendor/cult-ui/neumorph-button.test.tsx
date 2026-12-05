// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import NeumorphButton from './neumorph-button';

describe('Cult UI/NeumorphButton (vendored, unmodified)', () => {
  it('renders the default medium button in upper case and fires onClick', () => {
    const onClick = vi.fn();
    render(<NeumorphButton onClick={onClick}>Save</NeumorphButton>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveClass('bg-[#36322F]', 'h-11', 'uppercase');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('applies intent, size and full width', () => {
    render(
      <NeumorphButton intent='danger' size='small' fullWidth className='mt-2'>
        Delete
      </NeumorphButton>,
    );
    const button = screen.getByRole('button', { name: 'Delete' });
    expect(button).toHaveClass('bg-[#E6492D]', 'h-9', 'w-full', 'mt-2');
    expect(button).not.toHaveClass('uppercase');
  });

  it('disables itself and shows a spinner while loading', () => {
    const onClick = vi.fn();
    render(
      <NeumorphButton loading onClick={onClick}>
        Wait
      </NeumorphButton>,
    );
    const button = screen.getByRole('button', { name: 'Wait' });
    expect(button).toBeDisabled();
    expect(button.querySelector('svg.animate-spin')).not.toBeNull();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('honours disabled without a spinner', () => {
    render(<NeumorphButton disabled>Off</NeumorphButton>);
    const button = screen.getByRole('button', { name: 'Off' });
    expect(button).toBeDisabled();
    expect(button.querySelector('svg')).toBeNull();
  });
});
