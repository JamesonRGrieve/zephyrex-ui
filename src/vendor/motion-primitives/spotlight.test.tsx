// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spotlight } from './spotlight';

describe('Motion Primitives/Spotlight (vendored, unmodified)', () => {
  it('renders a rounded, pointer-events-none overlay', () => {
    const { container } = render(
      <div>
        <Spotlight />
      </div>,
    );
    const el = container.querySelector('.rounded-full') as HTMLElement;
    expect(el).toBeTruthy();
    expect(el).toHaveClass('pointer-events-none', 'absolute');
  });

  it('sizes the spotlight from the `size` prop', () => {
    const { container } = render(
      <div>
        <Spotlight size={150} />
      </div>,
    );
    const el = container.querySelector('.rounded-full') as HTMLElement;
    expect(el.style.width).toBe('150px');
    expect(el.style.height).toBe('150px');
  });

  it('merges a custom className', () => {
    const { container } = render(
      <div>
        <Spotlight className='from-primary' />
      </div>,
    );
    expect(container.querySelector('.rounded-full')).toHaveClass('from-primary');
  });
});
