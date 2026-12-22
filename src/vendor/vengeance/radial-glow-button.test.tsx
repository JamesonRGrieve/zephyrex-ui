// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RadialGlowButton } from './radial-glow-button';

describe('Vengeance UI/RadialGlowButton (vendored, unmodified)', () => {
  it('renders its default label as a non-submitting button over the glow layers', () => {
    render(<RadialGlowButton />);
    const button = screen.getByRole('button', { name: 'Get Extension' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('rg-button');
    expect(button.querySelector('.rg-shine > span')).not.toBeNull();
    expect(button.querySelector('.rg-bg')).not.toBeNull();
    expect(button.querySelector('.rg-label')).toHaveTextContent('Get Extension');
  });

  it('ships the registered custom properties its hover transition animates', () => {
    const { container } = render(<RadialGlowButton />);
    const css = container.querySelector('style')?.textContent ?? '';
    expect(css).toContain('@property --rg-pos-x');
    expect(css).toContain('.rg-button:hover');
    expect(css).toContain('@keyframes rg-spin');
  });

  it('forwards the click handler, attributes and classes, letting callers override the type', () => {
    const onClick = vi.fn();
    render(
      <RadialGlowButton type='submit' className='wide' onClick={onClick} aria-describedby='hint'>
        Install
      </RadialGlowButton>,
    );
    const button = screen.getByRole('button', { name: 'Install' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('aria-describedby', 'hint');
    expect(button).toHaveClass('rg-button', 'wide');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
