// SPDX-License-Identifier: AGPL-3.0-or-later
// Shared behaviour spec for Cult UI's two SVG shape sets (static and stroke-drawn),
// which expose the same `{ className, flip }` contract on every `*Svg` export.
import { render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { describe, expect, it } from 'vitest';

type Flip = 'none' | 'vertical' | 'horizontal' | 'both';
export type ShapeComponent = ComponentType<{ className?: string; flip?: Flip }>;

/** Every `*Svg` component a shape module exports, by name. */
export function shapesOf(mod: Record<string, unknown>): [string, ShapeComponent][] {
  return Object.entries(mod).filter(([name]) => name.endsWith('Svg')) as [string, ShapeComponent][];
}

/** The `<title>` of each shape, keyed by export name. */
export function titlesOf(mod: Record<string, unknown>): Record<string, string> {
  return Object.fromEntries(
    shapesOf(mod).map(([name, Shape]) => {
      const { container, unmount } = render(<Shape />);
      const title = container.querySelector('title')?.textContent ?? '';
      unmount();
      return [name, title];
    }),
  );
}

export function describeShapeSet(title: string, mod: Record<string, unknown>, count: number): void {
  const shapes = shapesOf(mod);

  describe(`${title} (vendored, unmodified)`, () => {
    it(`ships ${count} shapes`, () => {
      expect(shapes).toHaveLength(count);
    });

    it.each(shapes)('%s draws a titled, stroked outline that can be mirrored', (_name, Shape) => {
      const { container, rerender } = render(<Shape className='extra' />);
      const svg = () => container.querySelector('svg') as SVGSVGElement;
      expect(svg()).toHaveClass('w-full', 'stroke-2', 'extra');
      expect(svg()).not.toHaveClass('origin-center');
      expect(svg().getAttribute('viewBox')).toMatch(/^0 0 \d+ \d+$/);
      expect(svg().querySelector('title')?.textContent).not.toBe('');
      expect(svg().querySelector('[stroke="currentColor"]')).not.toBeNull();
      rerender(<Shape flip='both' />);
      expect(svg()).toHaveClass('origin-center', '-scale-x-100', '-scale-y-100');
      rerender(<Shape flip='vertical' />);
      expect(svg()).toHaveClass('-scale-y-100');
      expect(svg()).not.toHaveClass('-scale-x-100');
    });
  });
}
