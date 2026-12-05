// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SquigglyArrow from './squiggle-arrow';

const svgOf = () => screen.getByTitle('Squiggly arrow').closest('svg') as SVGSVGElement;

describe('Cult UI/SquigglyArrow (vendored, unmodified)', () => {
  it('draws a wavy arrow pointing right by default', () => {
    render(<SquigglyArrow />);
    const svg = svgOf();
    expect(svg).toHaveAttribute('width', '200');
    expect(svg.querySelector('g')).toHaveAttribute('transform', 'rotate(0)');
    expect(svg.querySelectorAll('path')[0].getAttribute('d')).toMatch(/^M 15 50 Q 35 35/);
  });

  it('rotates for each direction', () => {
    const { rerender } = render(<SquigglyArrow direction='left' />);
    expect(svgOf().querySelector('g')).toHaveAttribute('transform', 'rotate(180 100 50)');
    rerender(<SquigglyArrow direction='down' />);
    expect(svgOf().querySelector('g')).toHaveAttribute('transform', 'rotate(90 100 50)');
    rerender(<SquigglyArrow direction='up' />);
    expect(svgOf().querySelector('g')).toHaveAttribute('transform', 'rotate(-90 100 50)');
  });

  it('switches variant, stroke and class', () => {
    render(<SquigglyArrow variant='smooth' strokeWidth={5} className='text-red-500' width={50} height={25} />);
    const svg = svgOf();
    expect(svg).toHaveClass('text-red-500');
    expect(svg).toHaveAttribute('height', '25');
    const body = svg.querySelectorAll('path')[0];
    expect(body.getAttribute('d')).toBe('M 15 50 Q 60 38, 100 48 Q 135 56, 158 50');
    expect(body).toHaveAttribute('stroke-width', '5');
  });
});
