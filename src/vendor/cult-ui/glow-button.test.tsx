// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import EnhancedGlowingButton from './glow-button';

const glowOf = (link: HTMLElement) => link.firstElementChild as HTMLElement;

describe('Cult UI/GlowButton (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders a link with its text and colours', () => {
    render(<EnhancedGlowingButton href='/go' text='Go' textColor='rgb(1, 2, 3)' backgroundColor='rgb(4, 5, 6)' />);
    const link = screen.getByRole('link', { name: 'Go' });
    expect(link).toHaveAttribute('href', '/go');
    expect(link.style.backgroundColor).toBe('rgb(4, 5, 6)');
    expect(screen.getByText('Go').style.color).toBe('rgb(1, 2, 3)');
    expect(glowOf(link).style.opacity).toBe('0');
  });

  it('shows the glow on hover and follows the pointer across the button', () => {
    render(<EnhancedGlowingButton href='/go' text='Go' />);
    const link = screen.getByRole('link', { name: 'Go' });
    vi.spyOn(link, 'getBoundingClientRect').mockReturnValue({ left: 100, width: 200 } as DOMRect);
    fireEvent.mouseEnter(link);
    expect(glowOf(link).style.opacity).toBe('1');
    fireEvent.mouseMove(window, { clientX: 150 });
    expect(glowOf(link).style.transform).toContain('calc(25% - 102px)');
    fireEvent.mouseLeave(link);
    expect(glowOf(link).style.opacity).toBe('0');
    fireEvent.mouseMove(window, { clientX: 300 });
    expect(glowOf(link).style.transform).toContain('calc(25% - 102px)');
  });
});
