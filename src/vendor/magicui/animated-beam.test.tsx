// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import { AnimatedBeam, type AnimatedBeamProps } from './animated-beam';

function Harness(props: Partial<AnimatedBeamProps>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} data-testid='container'>
      <div ref={fromRef} data-testid='from' />
      <div ref={toRef} data-testid='to' />
      <AnimatedBeam {...props} containerRef={containerRef} fromRef={fromRef} toRef={toRef} />
    </div>
  );
}

describe('Magic UI/AnimatedBeam (vendored, unmodified)', () => {
  it('renders an absolutely positioned, non-interactive svg', () => {
    const { container } = render(<Harness />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveClass('pointer-events-none');
    expect(svg).toHaveClass('absolute');
  });

  it('draws two stroked paths (base + animated gradient)', () => {
    const { container } = render(<Harness />);
    const paths = container.querySelectorAll('path');
    expect(paths).toHaveLength(2);
  });

  it('applies the path color and width to the base path', () => {
    const { container } = render(<Harness pathColor='red' pathWidth={4} pathOpacity={0.5} />);
    const basePath = container.querySelector('path');
    expect(basePath).toHaveAttribute('stroke', 'red');
    expect(basePath).toHaveAttribute('stroke-width', '4');
    expect(basePath).toHaveAttribute('stroke-opacity', '0.5');
  });

  it('renders a linear gradient with the requested stop colors', () => {
    const { container } = render(<Harness gradientStartColor='#111111' gradientStopColor='#222222' />);
    const stops = container.querySelectorAll('stop');
    expect(stops.length).toBeGreaterThanOrEqual(2);
    expect(stops[0]).toHaveAttribute('stop-color', '#111111');
    expect(container.querySelector('linearGradient')).not.toBeNull();
  });

  it('merges a custom className onto the svg', () => {
    const { container } = render(<Harness className='beam-x' />);
    expect(container.querySelector('svg')).toHaveClass('beam-x');
  });
});
