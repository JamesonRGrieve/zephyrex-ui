// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { type Colors, Liquid } from './liquid-gradient';

const colors = Object.fromEntries(
  Array.from({ length: 17 }, (_, i) => [`color${i + 1}`, `#${String(i + 1).padStart(2, '0').repeat(3)}`]),
) as Colors;

describe('Vengeance UI/Liquid gradient (vendored, unmodified)', () => {
  it('stacks seven blended gradient layers', () => {
    const { container } = render(<Liquid isHovered={false} colors={colors} />);
    const layers = [...container.children] as HTMLElement[];
    expect(layers).toHaveLength(7);
    expect(layers.slice(0, 6).every((l) => l.classList.contains('mix-blend-difference'))).toBe(true);
    expect(layers[6]).toHaveClass('mix-blend-hard-light');
    // the first three layers are the small ones, the rest the large ones
    expect(layers[2]).toHaveClass('w-[443px]');
    expect(layers[3]).toHaveClass('w-[756px]');
  });

  it('draws each layer as a pill filled by one radial gradient with a stop per colour step', () => {
    const { container } = render(<Liquid isHovered={false} colors={colors} />);
    const svgs = container.querySelectorAll('svg');
    expect(svgs).toHaveLength(7);
    for (const svg of svgs) {
      expect(svg).toHaveAttribute('viewBox', '0 0 1030 280');
      expect(svg.querySelector('rect')).toHaveAttribute('fill', 'url(#paint0_radial_905_231)');
      const gradient = svg.querySelector('radialGradient');
      expect(gradient).toHaveAttribute('id', 'paint0_radial_905_231');
      // the busiest state has 14 stops; the other states repeat their last stop
      expect(gradient?.querySelectorAll('stop')).toHaveLength(14);
    }
  });

  it('keeps the same layers when hover starts and ends', () => {
    const { container, rerender } = render(<Liquid isHovered={false} colors={colors} />);
    rerender(<Liquid isHovered colors={colors} />);
    expect(container.querySelectorAll('svg')).toHaveLength(7);
    rerender(<Liquid isHovered={false} colors={colors} />);
    expect(container.querySelectorAll('stop')).toHaveLength(7 * 14);
  });
});
