// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressiveBlur } from './progressive-blur';

describe('Motion Primitives/ProgressiveBlur (vendored, unmodified)', () => {
  it('renders one blur layer per requested layer', () => {
    const { container } = render(<ProgressiveBlur blurLayers={8} />);
    expect(container.querySelectorAll('.pointer-events-none.absolute.inset-0')).toHaveLength(8);
  });

  it('enforces a minimum of two layers', () => {
    const { container } = render(<ProgressiveBlur blurLayers={1} />);
    expect(container.querySelectorAll('.pointer-events-none.absolute.inset-0')).toHaveLength(2);
  });

  it('applies a custom className to the relative wrapper', () => {
    const { container } = render(<ProgressiveBlur className='h-24' />);
    expect(container.firstChild).toHaveClass('relative', 'h-24');
  });

  it('sets a mask gradient and backdrop filter on each layer', () => {
    const { container } = render(<ProgressiveBlur blurLayers={4} />);
    const layer = container.querySelector('.pointer-events-none.absolute.inset-0') as HTMLElement;
    expect(layer.style.maskImage).toContain('linear-gradient');
    expect(layer.style.backdropFilter).toContain('blur');
  });
});
