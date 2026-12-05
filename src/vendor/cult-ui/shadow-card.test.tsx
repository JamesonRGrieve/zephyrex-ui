// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  ShadowCard,
  ShadowCardBackdrop,
  ShadowCardBevel,
  ShadowCardFooter,
  ShadowCardGlow,
  ShadowCardPixelGradient,
  ShadowCardVerticalText,
} from './shadow-card';

const slot = (name: string) => document.querySelector(`[data-slot="${name}"]`) as HTMLElement;

describe('Cult UI/ShadowCard (vendored, unmodified)', () => {
  it('composes every part with its slot and classes', () => {
    render(
      <ShadowCard className='h-40'>
        <ShadowCardBackdrop className='inset-0' />
        <ShadowCardGlow className='glow' style={{ opacity: 0.5 }} />
        <ShadowCardVerticalText style={{ color: 'red' }}>Side</ShadowCardVerticalText>
        <ShadowCardFooter>Foot</ShadowCardFooter>
        <ShadowCardBevel barClassName='w-4 bg-red-500' />
      </ShadowCard>,
    );
    expect(slot('shadow-card')).toHaveClass('relative', 'overflow-hidden', 'h-40');
    expect(slot('shadow-card-backdrop')).toHaveClass('absolute', 'inset-0');
    expect(slot('shadow-card-glow').style.opacity).toBe('0.5');
    const vertical = screen.getByText('Side');
    expect(vertical.style.writingMode).toBe('vertical-rl');
    expect(vertical.style.transform).toBe('rotate(180deg)');
    expect(vertical.style.color).toBe('red');
    expect(screen.getByText('Foot')).toHaveClass('bottom-6');
    const bevel = slot('shadow-card-bevel');
    expect(bevel).toHaveAttribute('aria-hidden', 'true');
    expect(bevel.children[0]).toHaveClass('bg-red-500', 'w-4');
    expect(bevel.children[1]).toHaveClass('bg-red-500');
  });

  it('renders its child element with asChild', () => {
    render(
      <ShadowCard asChild>
        <a href='/x'>Link card</a>
      </ShadowCard>,
    );
    expect(screen.getByRole('link', { name: 'Link card' })).toHaveAttribute('data-slot', 'shadow-card');
  });

  it('paints the default 10x10 pixel mesh, or the given colours', () => {
    const { rerender } = render(<ShadowCardPixelGradient />);
    const mesh = slot('shadow-card-pixel-gradient');
    expect(mesh.children).toHaveLength(10);
    expect(mesh.children[0].children).toHaveLength(10);
    rerender(<ShadowCardPixelGradient colors={[['rgb(1, 1, 1)', 'rgb(2, 2, 2)']]} />);
    expect(mesh.children).toHaveLength(1);
    expect((mesh.children[0].children[1] as HTMLElement).style.backgroundColor).toBe('rgb(2, 2, 2)');
  });
});
