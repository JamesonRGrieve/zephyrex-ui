// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BorderTrail } from './border-trail';

describe('Motion Primitives/BorderTrail (vendored, unmodified)', () => {
  it('sizes the trailing dot from the `size` prop', () => {
    const { container } = render(
      <div className='relative h-24 w-24'>
        <BorderTrail size={80} />
      </div>,
    );
    const trail = container.querySelector('.aspect-square') as HTMLElement;
    expect(trail).toBeTruthy();
    expect(trail.style.width).toBe('80px');
  });

  it('renders a masked wrapper that overlays its parent', () => {
    const { container } = render(
      <div className='relative'>
        <BorderTrail />
      </div>,
    );
    const wrapper = container.querySelector('.pointer-events-none.absolute.inset-0');
    expect(wrapper).toBeTruthy();
  });

  it('merges a custom className onto the dot, overriding the default color', () => {
    const { container } = render(
      <div className='relative'>
        <BorderTrail className='bg-primary' />
      </div>,
    );
    const trail = container.querySelector('.aspect-square') as HTMLElement;
    expect(trail).toHaveClass('bg-primary');
    expect(trail).not.toHaveClass('bg-zinc-500');
  });
});
