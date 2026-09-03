// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GlowBorderCard } from './glow-border-card';

describe('Vengeance UI/GlowBorderCard (vendored, unmodified)', () => {
  it('renders its children', () => {
    render(<GlowBorderCard>inner content</GlowBorderCard>);
    expect(screen.getByText('inner content')).toBeInTheDocument();
  });

  it('threads the animation duration into a CSS variable', () => {
    render(
      <GlowBorderCard data-testid='glow' animationDuration={7}>
        x
      </GlowBorderCard>,
    );
    expect(screen.getByTestId('glow').style.getPropertyValue('--glow-animation-duration')).toBe('7s');
  });

  it('populates the ten glow-color variables from a preset', () => {
    render(
      <GlowBorderCard data-testid='glow' colorPreset='ocean'>
        x
      </GlowBorderCard>,
    );
    const style = screen.getByTestId('glow').style;
    expect(style.getPropertyValue('--glow-color-1')).toBe('#006699');
    expect(style.getPropertyValue('--glow-color-10')).toBe('#006699');
  });

  it('pauses the glow animation when paused', () => {
    const { container } = render(
      <GlowBorderCard paused colorPreset='aurora'>
        x
      </GlowBorderCard>,
    );
    expect(container.querySelector('.glow-conic')).toHaveClass('[animation-play-state:paused]');
  });

  it('forwards a ref to the root element', () => {
    let node: HTMLDivElement | null = null;
    render(
      <GlowBorderCard
        ref={(el) => {
          node = el;
        }}
      >
        x
      </GlowBorderCard>,
    );
    expect(node).toBeInstanceOf(HTMLDivElement);
  });
});
