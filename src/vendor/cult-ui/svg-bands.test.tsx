// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import type { ComponentType } from 'react';
import { describe, expect, it } from 'vitest';
import * as bands from './svg-bands';

const shapes = Object.entries(bands).filter(([name]) => name.endsWith('Svg')) as [string, ComponentType<{ className?: string }>][];

describe('Cult UI/SvgBands (vendored, unmodified)', () => {
  it('ships 22 ready-made bands', () => {
    expect(shapes).toHaveLength(22);
  });

  it.each(shapes)('%s draws a titled, themed, stroked outline', (_name, Shape) => {
    const { container } = render(<Shape className='extra' />);
    const svg = container.querySelector('svg') as SVGSVGElement;
    expect(svg).toHaveClass('w-full', 'fill-background', 'text-foreground', 'extra');
    expect(svg.getAttribute('viewBox')).toMatch(/^0 0 \d+ \d+$/);
    expect(svg.querySelector('title')?.textContent).not.toBe('');
    expect(svg.querySelector('path[stroke="currentColor"]')?.getAttribute('d')).toMatch(/^M/);
  });

  it('draws a custom band, mirrored around its centre on request', () => {
    const { container, rerender } = render(<bands.BandShape path='M0 0H10V10Z' viewBox='0 0 10 10' />);
    const svg = () => container.querySelector('svg') as SVGSVGElement;
    expect(screen.getByTitle('Decorative section shape')).toBeInTheDocument();
    expect(svg().querySelector('path')).toHaveAttribute('d', 'M0 0H10V10Z');
    expect(svg()).not.toHaveClass('origin-center');
    rerender(<bands.BandShape path='M0 0Z' viewBox='0 0 10 10' flip='both' title='Trim' />);
    expect(svg()).toHaveClass('origin-center', '-scale-x-100', '-scale-y-100');
    expect(screen.getByTitle('Trim')).toBeInTheDocument();
    rerender(<bands.BandShape path='M0 0Z' viewBox='0 0 10 10' flip='horizontal' />);
    expect(svg()).toHaveClass('-scale-x-100');
    expect(svg()).not.toHaveClass('-scale-y-100');
  });

  it('builds even battlements and sawtooth profiles, rejecting too few teeth', () => {
    expect(bands.castleWallBandPath(1)).toBe('M1 179H2399V46H1200V106H1V46V179Z');
    expect(bands.castleWallBandPath(3).match(/V106/g)).toHaveLength(3);
    expect(() => bands.castleWallBandPath(0)).toThrow(RangeError);
    expect(bands.zigzagSawtoothBandPath(2)).toBe('M1 199V100L600 2L1200 100L1800 2L2399 100V199H1Z');
    expect(bands.zigzagSawtoothBandPath(8).match(/ 2L/g)).toHaveLength(8);
    expect(() => bands.zigzagSawtoothBandPath(1)).toThrow('teeth must be >= 2');
  });

  it('honours the sawtooth tooth count', () => {
    const { container } = render(<bands.ZigzagSawtoothBandSvg teeth={4} />);
    expect(container.querySelector('path')).toHaveAttribute('d', bands.zigzagSawtoothBandPath(4));
  });
});
