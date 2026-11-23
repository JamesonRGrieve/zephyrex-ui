// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NeonGradientCard } from './neon-gradient-card';

const rootOf = (container: HTMLElement): HTMLElement => container.firstElementChild as HTMLElement;

describe('Magic UI/NeonGradientCard (vendored, unmodified)', () => {
  it('renders its children inside the card', () => {
    render(<NeonGradientCard>content</NeonGradientCard>);
    expect(screen.getByText('content')).toBeInTheDocument();
  });

  it('publishes border size, radius and the inner radius', () => {
    const { container } = render(
      <NeonGradientCard borderSize={4} borderRadius={16}>
        x
      </NeonGradientCard>,
    );
    const style = rootOf(container).style;
    expect(style.getPropertyValue('--border-size')).toBe('4px');
    expect(style.getPropertyValue('--border-radius')).toBe('16px');
    expect(style.getPropertyValue('--card-content-radius')).toBe('12px');
  });

  it('publishes the neon colours', () => {
    const { container } = render(
      <NeonGradientCard neonColors={{ firstColor: '#111111', secondColor: '#222222' }}>x</NeonGradientCard>,
    );
    const style = rootOf(container).style;
    expect(style.getPropertyValue('--neon-first-color')).toBe('#111111');
    expect(style.getPropertyValue('--neon-second-color')).toBe('#222222');
  });

  it('merges a className and forwards props', () => {
    const { container } = render(
      <NeonGradientCard className='neon-x' data-testid='neon'>
        x
      </NeonGradientCard>,
    );
    expect(rootOf(container)).toHaveClass('neon-x');
    expect(screen.getByTestId('neon')).toBeInTheDocument();
  });

  it('stops listening for resizes on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<NeonGradientCard>x</NeonGradientCard>);
    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
    remove.mockRestore();
  });
});
