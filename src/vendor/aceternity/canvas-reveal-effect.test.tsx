// SPDX-License-Identifier: AGPL-3.0-or-later
import type * as Fiber from '@react-three/fiber';
import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { CanvasRevealEffect } from './canvas-reveal-effect';

/** A uniform value as the shader props carry it: JSON-serializable. */
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type ShaderProps = { source: string; uniforms: Record<string, { value: Json; type: string }> };

// WebGL cannot run under happy-dom: replace the R3F canvas with a probe exposing the shader material's props.
vi.mock('@react-three/fiber', async (importOriginal) => ({
  ...(await importOriginal<typeof Fiber>()),
  Canvas: ({ className, children }: { className: string; children: ReactElement<ShaderProps> }) => (
    <div data-testid='r3f-canvas' className={className} data-source={children.props.source} data-uniforms={JSON.stringify(children.props.uniforms)} />
  ),
}));

const probe = () => screen.getByTestId('r3f-canvas');
const uniforms = () => JSON.parse(probe().dataset.uniforms as string) as Record<string, { value: Json }>;

describe('Aceternity/CanvasRevealEffect (vendored, unmodified)', () => {
  it('fills its container with a shader canvas and a bottom gradient by default', () => {
    const { container } = render(<CanvasRevealEffect containerClassName='cr-x' />);
    expect(container.firstElementChild).toHaveClass('cr-x');
    expect(probe()).toHaveClass('absolute', 'inset-0');
    expect(container.querySelector('.bg-gradient-to-t')).not.toBeNull();
  });

  it('bakes the animation speed into the shader and passes dot size and opacities as uniforms', () => {
    render(<CanvasRevealEffect animationSpeed={3} dotSize={5} opacities={[0.1, 1]} showGradient={false} />);
    expect(probe().dataset.source).toContain('float animation_speed_factor = 3.0;');
    expect(uniforms().u_dot_size.value).toBe(5);
    expect(uniforms().u_opacities.value).toEqual([0.1, 1]);
  });

  it('spreads one colour over all six colour slots, normalised to 0-1', () => {
    render(<CanvasRevealEffect colors={[[255, 0, 0]]} />);
    const slots = uniforms().u_colors.value as number[][];
    expect(slots).toHaveLength(6);
    expect(slots.every((slot) => slot.join() === '1,0,0')).toBe(true);
  });

  it('omits the gradient on request', () => {
    const { container } = render(<CanvasRevealEffect showGradient={false} />);
    expect(container.querySelector('.bg-gradient-to-t')).toBeNull();
  });
});
