// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AnimatedThemeToggler } from './animated-theme-toggler';

describe('Magic UI/AnimatedThemeToggler (vendored, unmodified)', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark');
    delete document.documentElement.dataset.magicuiThemeVt;
  });

  it('renders a button with an accessible label', () => {
    render(<AnimatedThemeToggler />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
    expect(screen.getByText('Toggle theme')).toHaveClass('sr-only');
  });

  it('renders an icon glyph inside the button', () => {
    const { container } = render(<AnimatedThemeToggler />);
    expect(container.querySelector('button svg')).not.toBeNull();
  });

  it('toggles the documentElement `dark` class on click (uncontrolled)', () => {
    render(<AnimatedThemeToggler />);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    fireEvent.click(screen.getByRole('button'));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('invokes onThemeChange in controlled mode', () => {
    const onThemeChange = vi.fn();
    render(<AnimatedThemeToggler theme='light' onThemeChange={onThemeChange} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });

  it('merges a custom className onto the button', () => {
    render(<AnimatedThemeToggler className='toggle-x' />);
    expect(screen.getByRole('button')).toHaveClass('toggle-x');
  });
});
