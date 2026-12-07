// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HaloBadge } from './halo-badge';

const surface = (text: string) => screen.getByText(text).closest('.rounded-full.border') as HTMLElement;

describe('Cult UI/HaloBadge (vendored, unmodified)', () => {
  it('renders a chromed, translucent pill with the label', () => {
    const { container } = render(<HaloBadge className='extra'>New</HaloBadge>);
    const root = container.querySelector('[data-slot="halo-badge"]') as HTMLElement;
    expect(root).toHaveClass('extra');
    expect(surface('New')).toHaveClass('text-primary', 'h-5', 'backdrop-blur-xl', 'active:scale-[0.96]');
  });

  it('picks label colours per variant', () => {
    render(
      <>
        <HaloBadge variant='secondary'>S</HaloBadge>
        <HaloBadge variant='destructive'>D</HaloBadge>
        <HaloBadge variant='outline'>O</HaloBadge>
      </>,
    );
    expect(surface('S')).toHaveClass('text-muted-foreground');
    expect(surface('D')).toHaveClass('text-destructive');
    expect(surface('O')).toHaveClass('text-foreground');
  });

  it('shapes numeric counts: a circle for one digit, tabular for more', () => {
    render(
      <>
        <HaloBadge tabularNums>7</HaloBadge>
        <HaloBadge tabularNums>{42}</HaloBadge>
      </>,
    );
    expect(surface('7')).toHaveClass('size-5');
    expect(surface('42')).toHaveClass('min-w-5');
    expect(screen.getByText('42')).toHaveClass('tabular-nums');
  });

  it('adds a hidden live dot', () => {
    render(<HaloBadge live>On air</HaloBadge>);
    expect(surface('On air').querySelector('[aria-hidden]')).toHaveClass('rounded-full', 'bg-current');
    expect(screen.getByText('On air')).toHaveClass('min-w-[1ch]');
  });

  it('forwards hover handlers and drops chrome for solid, non-interactive badges', () => {
    const enter = vi.fn();
    const leave = vi.fn();
    const { container } = render(
      <HaloBadge onMouseEnter={enter} onMouseLeave={leave}>
        Hover
      </HaloBadge>,
    );
    const root = container.querySelector('[data-slot="halo-badge"]') as HTMLElement;
    fireEvent.mouseEnter(root);
    fireEvent.mouseLeave(root);
    expect(enter).toHaveBeenCalledOnce();
    expect(leave).toHaveBeenCalledOnce();
    render(
      <HaloBadge translucent={false} interactive={false}>
        Flat
      </HaloBadge>,
    );
    expect(surface('Flat')).not.toHaveClass('backdrop-blur-xl');
    expect(surface('Flat')).not.toHaveClass('touch-manipulation');
  });
});
