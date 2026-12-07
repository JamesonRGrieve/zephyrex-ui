// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GradientButtonGroup } from './gradient-button-group';

const theme = vi.hoisted(() => ({ resolvedTheme: 'dark', setTheme: vi.fn() }));
vi.mock('next-themes', () => ({ useTheme: () => theme }));

describe('Cult UI/GradientButtonGroup (vendored, unmodified)', () => {
  beforeEach(() => {
    theme.resolvedTheme = 'dark';
    theme.setTheme.mockReset();
  });

  it('marks Dashboard as the current page and moves the selection on click', () => {
    render(<GradientButtonGroup />);
    const dashboard = screen.getByRole('button', { name: 'Dashboard' });
    expect(dashboard).toHaveAttribute('aria-current', 'page');
    expect(dashboard).toHaveClass('text-white');
    fireEvent.click(screen.getByRole('button', { name: 'Storage' }));
    expect(screen.getByRole('button', { name: 'Storage' })).toHaveAttribute('aria-current', 'page');
    expect(dashboard).not.toHaveAttribute('aria-current');
    fireEvent.click(screen.getByRole('button', { name: 'Storage' }));
    expect(screen.getByRole('button', { name: 'Storage' })).toHaveAttribute('aria-current', 'page');
  });

  it('toggles the theme from dark to light', () => {
    render(<GradientButtonGroup />);
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(theme.setTheme).toHaveBeenCalledWith('light');
  });

  it('uses the light palette and offers dark mode in light theme', () => {
    theme.resolvedTheme = 'light';
    render(<GradientButtonGroup />);
    expect(screen.getByRole('button', { name: 'Dashboard' })).toHaveClass('text-zinc-900');
    expect(screen.getByRole('button', { name: 'Analytics' })).toHaveClass('text-zinc-400');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(theme.setTheme).toHaveBeenCalledWith('dark');
  });
});
