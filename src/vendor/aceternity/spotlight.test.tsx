// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spotlight } from './spotlight';

describe('Aceternity UI/Spotlight (vendored, unmodified)', () => {
  it('renders an svg carrying the spotlight animation class', () => {
    const { container } = render(<Spotlight />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveClass('animate-spotlight');
  });

  it('defaults the ellipse fill to white', () => {
    const { container } = render(<Spotlight />);
    expect(container.querySelector('ellipse')).toHaveAttribute('fill', 'white');
  });

  it('honors a custom fill', () => {
    const { container } = render(<Spotlight fill='#7b61ff' />);
    expect(container.querySelector('ellipse')).toHaveAttribute('fill', '#7b61ff');
  });

  it('merges a custom className onto the svg', () => {
    const { container } = render(<Spotlight className='left-60' />);
    expect(container.querySelector('svg')).toHaveClass('left-60');
  });
});
