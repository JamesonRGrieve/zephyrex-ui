// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AnimatedButton from './animated-button';

describe('Vengeance UI/AnimatedButton (vendored, unmodified)', () => {
  it('renders a button with the default label', () => {
    render(<AnimatedButton />);
    const button = screen.getByRole('button', { name: 'Browse Components' });
    expect(button).toHaveClass('inline-flex', 'border-border');
  });

  it('passes native props through and merges the caller class', () => {
    const onClick = vi.fn();
    render(
      <AnimatedButton type='submit' className='w-40' onClick={onClick}>
        Save
      </AnimatedButton>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveClass('w-40');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('honours disabled', () => {
    const onClick = vi.fn();
    render(
      <AnimatedButton disabled onClick={onClick}>
        Busy
      </AnimatedButton>,
    );
    const button = screen.getByRole('button', { name: 'Busy' });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders as another motion element through `as`', () => {
    // The props type is the button's, so link-only attributes go through a spread.
    const link: Record<string, string> = { href: '/docs' };
    render(
      <AnimatedButton as='a' {...link}>
        Docs
      </AnimatedButton>,
    );
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs');
  });
});
