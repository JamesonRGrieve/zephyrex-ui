// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PulsatingButton } from './pulsating-button';

describe('Magic UI/PulsatingButton (vendored, unmodified)', () => {
  it('renders its label inside a button', () => {
    render(<PulsatingButton>Pulse</PulsatingButton>);
    expect(screen.getByRole('button', { name: 'Pulse' })).toBeInTheDocument();
  });

  it('uses the pulse animation by default and ripple on request', () => {
    const { container, rerender } = render(<PulsatingButton>Pulse</PulsatingButton>);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass('animate-pulse');
    rerender(<PulsatingButton variant='ripple'>Pulse</PulsatingButton>);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass('animate-pulse-ripple');
  });

  it('publishes duration, distance and an explicit pulse colour', () => {
    render(
      <PulsatingButton duration='2s' distance='12px' pulseColor='#ff0000'>
        Pulse
      </PulsatingButton>,
    );
    const style = screen.getByRole('button').style;
    expect(style.getPropertyValue('--duration')).toBe('2s');
    expect(style.getPropertyValue('--distance')).toBe('12px');
    expect(style.getPropertyValue('--pulse-color')).toBe('#ff0000');
  });

  it('mirrors its computed background into --bg when no pulse colour is given', () => {
    // happy-dom loads no stylesheet, so give the button a computable background.
    render(<PulsatingButton style={{ backgroundColor: 'rgb(1, 2, 3)' }}>Pulse</PulsatingButton>);
    expect(screen.getByRole('button').style.getPropertyValue('--bg')).toBe('rgb(1, 2, 3)');
  });

  it('calls onClick and forwards the ref', async () => {
    const onClick = vi.fn();
    let node: HTMLButtonElement | null = null;
    render(
      <PulsatingButton
        onClick={onClick}
        ref={(el) => {
          node = el;
        }}
      >
        Pulse
      </PulsatingButton>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
    expect(node).toBeInstanceOf(HTMLButtonElement);
  });

  it('stops observing theme changes on unmount', () => {
    const disconnect = vi.spyOn(MutationObserver.prototype, 'disconnect');
    const { unmount } = render(<PulsatingButton>Pulse</PulsatingButton>);
    unmount();
    expect(disconnect).toHaveBeenCalledTimes(2);
    disconnect.mockRestore();
  });
});
