// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedGradientText } from './animated-gradient-text';

describe('Magic UI/AnimatedGradientText (vendored, unmodified)', () => {
  it('renders its children inside a span', () => {
    render(<AnimatedGradientText>Gradient copy</AnimatedGradientText>);
    const span = screen.getByText('Gradient copy');
    expect(span.tagName).toBe('SPAN');
  });

  it('publishes the from/to colors as CSS custom properties', () => {
    render(
      <AnimatedGradientText colorFrom='#123456' colorTo='#abcdef' data-testid='agt'>
        x
      </AnimatedGradientText>,
    );
    const el = screen.getByTestId('agt');
    expect(el.style.getPropertyValue('--color-from')).toBe('#123456');
    expect(el.style.getPropertyValue('--color-to')).toBe('#abcdef');
  });

  it('scales the background size with the speed prop', () => {
    render(
      <AnimatedGradientText speed={2} data-testid='agt'>
        x
      </AnimatedGradientText>,
    );
    expect(screen.getByTestId('agt').style.getPropertyValue('--bg-size')).toBe('600%');
  });

  it('applies the animate-gradient utility and merges className', () => {
    render(
      <AnimatedGradientText className='text-4xl' data-testid='agt'>
        x
      </AnimatedGradientText>,
    );
    const el = screen.getByTestId('agt');
    expect(el).toHaveClass('animate-gradient');
    expect(el).toHaveClass('text-4xl');
  });
});
