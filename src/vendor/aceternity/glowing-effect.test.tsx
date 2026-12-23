// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlowingEffect } from './glowing-effect';

afterEach(() => {
  vi.restoreAllMocks();
});

function glowLayer(): HTMLElement {
  const layer = document.querySelector('.ge-x');
  if (!(layer instanceof HTMLElement)) throw new Error('no glow layer');
  vi.spyOn(layer, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 200, height: 200, right: 200, bottom: 200, x: 0, y: 0, toJSON: () => ({}) });
  return layer;
}

// happy-dom's MouseEvent has no x/y, which the component reads, so set them directly.
const move = (x: number, y: number) => document.body.dispatchEvent(Object.assign(new Event('pointermove'), { x, y }));

describe('Aceternity/GlowingEffect (vendored, unmodified)', () => {
  it('is hidden and inert when disabled (the default)', () => {
    render(<GlowingEffect className='ge-x' />);
    const layer = glowLayer();
    expect(layer).toHaveClass('!hidden');
    move(195, 100);
    expect(layer.style.getPropertyValue('--active')).toBe('0');
  });

  it('activates when the pointer nears the edge and not in the inactive centre', async () => {
    render(<GlowingEffect className='ge-x' disabled={false} proximity={10} inactiveZone={0.5} />);
    const layer = glowLayer();
    move(195, 100);
    await vi.waitFor(() => expect(layer.style.getPropertyValue('--active')).toBe('1'));
    move(100, 100);
    await vi.waitFor(() => expect(layer.style.getPropertyValue('--active')).toBe('0'));
    move(500, 500);
    await new Promise((resolve) => {
      setTimeout(resolve, 40);
    });
    expect(layer.style.getPropertyValue('--active')).toBe('0');
  });
});
