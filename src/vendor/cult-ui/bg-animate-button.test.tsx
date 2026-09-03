// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BgAnimateButton } from './bg-animate-button';

describe('Cult UI/BgAnimateButton (vendored, unmodified)', () => {
  it('renders a button with its children', () => {
    render(<BgAnimateButton>Go</BgAnimateButton>);
    expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
  });

  it('falls back to the default label', () => {
    render(<BgAnimateButton />);
    expect(screen.getByRole('button', { name: 'Button' })).toBeInTheDocument();
  });

  it('renders the animated gradient layer only when a gradient is set', () => {
    const { container: withGradient } = render(<BgAnimateButton gradient='forest'>x</BgAnimateButton>);
    expect(withGradient.querySelector('span')).not.toBeNull();

    const { container: none } = render(<BgAnimateButton>x</BgAnimateButton>);
    expect(none.querySelector('span')).toBeNull();
  });

  it('fires onClick', () => {
    const onClick = vi.fn();
    render(<BgAnimateButton onClick={onClick}>Tap</BgAnimateButton>);
    fireEvent.click(screen.getByRole('button', { name: 'Tap' }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
