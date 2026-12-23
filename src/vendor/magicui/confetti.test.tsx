// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import confetti from 'canvas-confetti';
import { describe, expect, it, vi } from 'vitest';
import { Confetti, ConfettiButton } from './confetti';

// Keep the canvas-confetti library inert: happy-dom has no real canvas context.
vi.mock('canvas-confetti', () => {
  const instance = Object.assign(vi.fn(), { reset: vi.fn() });
  const fn = Object.assign(vi.fn(), { create: vi.fn(() => instance), reset: vi.fn() });
  return { default: fn };
});

describe('Magic UI/Confetti (vendored, unmodified)', () => {
  it('renders a canvas and forwards className', () => {
    const { container } = render(<Confetti className='confetti-x' manualstart />);
    const canvas = container.querySelector('canvas');
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveClass('confetti-x');
  });

  it('renders any children alongside the canvas', () => {
    render(
      <Confetti manualstart>
        <span>overlay</span>
      </Confetti>,
    );
    expect(screen.getByText('overlay')).toBeInTheDocument();
  });

  it('creates a scoped confetti instance for the canvas', () => {
    render(<Confetti manualstart />);
    expect(confetti.create).toHaveBeenCalled();
  });

  it('ConfettiButton renders a button and fires confetti + onClick on click', () => {
    const onClick = vi.fn();
    render(<ConfettiButton onClick={onClick}>Party</ConfettiButton>);
    const button = screen.getByRole('button', { name: 'Party' });
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(confetti).toHaveBeenCalled();
  });
});
