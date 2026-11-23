// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedShinyText } from './animated-shiny-text';

describe('Magic UI/AnimatedShinyText (vendored, unmodified)', () => {
  it('renders its children inside a span', () => {
    render(<AnimatedShinyText>Shiny copy</AnimatedShinyText>);
    const span = screen.getByText('Shiny copy');
    expect(span.tagName).toBe('SPAN');
  });

  it('publishes the shimmer width as a CSS custom property', () => {
    render(
      <AnimatedShinyText shimmerWidth={200} data-testid='ast'>
        x
      </AnimatedShinyText>,
    );
    expect(screen.getByTestId('ast').style.getPropertyValue('--shiny-width')).toBe('200px');
  });

  it('applies the shiny-text animation utility and merges className', () => {
    render(
      <AnimatedShinyText className='text-lg' data-testid='ast'>
        x
      </AnimatedShinyText>,
    );
    const el = screen.getByTestId('ast');
    expect(el).toHaveClass('animate-shiny-text');
    expect(el).toHaveClass('text-lg');
  });

  it('forwards arbitrary span props', () => {
    render(
      <AnimatedShinyText aria-label='badge' data-testid='ast'>
        x
      </AnimatedShinyText>,
    );
    expect(screen.getByTestId('ast')).toHaveAttribute('aria-label', 'badge');
  });
});
