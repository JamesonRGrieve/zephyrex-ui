// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrbitingCircles } from './orbiting-circles';

describe('Magic UI/OrbitingCircles (vendored, unmodified)', () => {
  it('wraps every child in an orbiting element', () => {
    const { container } = render(
      <OrbitingCircles>
        <span>a</span>
        <span>b</span>
        <span>c</span>
      </OrbitingCircles>,
    );
    expect(container.querySelectorAll('.animate-orbit')).toHaveLength(3);
    expect(screen.getByText('b')).toBeInTheDocument();
  });

  it('spreads children evenly around the circle', () => {
    const { container } = render(
      <OrbitingCircles>
        <span>a</span>
        <span>b</span>
        <span>c</span>
        <span>d</span>
      </OrbitingCircles>,
    );
    const angles = [...container.querySelectorAll<HTMLElement>('.animate-orbit')].map((el) =>
      el.style.getPropertyValue('--angle'),
    );
    expect(angles).toEqual(['0', '90', '180', '270']);
  });

  it('divides the duration by the speed', () => {
    const { container } = render(
      <OrbitingCircles duration={20} speed={4}>
        <span>a</span>
      </OrbitingCircles>,
    );
    const orbit = container.querySelector('.animate-orbit') as HTMLElement;
    expect(orbit.style.getPropertyValue('--duration')).toBe('5');
  });

  it('draws the orbit path by default and hides it when path is false', () => {
    const { container, rerender } = render(
      <OrbitingCircles radius={80}>
        <span>a</span>
      </OrbitingCircles>,
    );
    expect(container.querySelector('circle')?.getAttribute('r')).toBe('80');
    rerender(
      <OrbitingCircles path={false}>
        <span>a</span>
      </OrbitingCircles>,
    );
    expect(container.querySelector('svg')).toBeNull();
  });

  it('reverses the animation direction when reverse is set', () => {
    const { container } = render(
      <OrbitingCircles reverse>
        <span>a</span>
      </OrbitingCircles>,
    );
    expect(container.querySelector('.animate-orbit')).toHaveClass('[animation-direction:reverse]');
  });
});
