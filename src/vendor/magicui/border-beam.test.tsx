// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BorderBeam } from './border-beam';

describe('Magic UI/BorderBeam (vendored, unmodified)', () => {
  it('renders a non-interactive, absolutely positioned overlay', () => {
    const { container } = render(<BorderBeam />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveClass('pointer-events-none');
    expect(outer).toHaveClass('absolute');
  });

  it('exposes the border width as a CSS custom property', () => {
    const { container } = render(<BorderBeam borderWidth={3} />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer.style.getPropertyValue('--border-beam-width')).toBe('3px');
  });

  it('publishes the beam gradient colors on the moving element', () => {
    const { container } = render(<BorderBeam colorFrom='#101010' colorTo='#202020' />);
    const beam = (container.firstElementChild as HTMLElement).firstElementChild as HTMLElement;
    expect(beam.style.getPropertyValue('--color-from')).toBe('#101010');
    expect(beam.style.getPropertyValue('--color-to')).toBe('#202020');
  });

  it('sizes the moving beam element to the size prop', () => {
    const { container } = render(<BorderBeam size={80} />);
    const beam = (container.firstElementChild as HTMLElement).firstElementChild as HTMLElement;
    expect(beam.style.width).toBe('80px');
  });

  it('merges a custom className onto the moving beam element', () => {
    const { container } = render(<BorderBeam className='beam-x' />);
    const beam = (container.firstElementChild as HTMLElement).firstElementChild as HTMLElement;
    expect(beam).toHaveClass('beam-x');
  });
});
