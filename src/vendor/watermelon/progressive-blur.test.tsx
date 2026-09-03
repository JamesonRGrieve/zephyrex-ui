// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressiveBlur } from './progressive-blur';

describe('Watermelon UI/ProgressiveBlur (vendored, unmodified)', () => {
  it('renders one blur layer per blurLayers (default 8)', () => {
    const { container } = render(<ProgressiveBlur />);
    expect(container.querySelectorAll('.pointer-events-none')).toHaveLength(8);
  });

  it('honors an explicit blurLayers count', () => {
    const { container } = render(<ProgressiveBlur blurLayers={4} />);
    expect(container.querySelectorAll('.pointer-events-none')).toHaveLength(4);
  });

  it('clamps to a minimum of two layers', () => {
    const { container } = render(<ProgressiveBlur blurLayers={1} />);
    expect(container.querySelectorAll('.pointer-events-none')).toHaveLength(2);
  });

  it('applies a custom className to the wrapper', () => {
    const { container } = render(<ProgressiveBlur className='h-24' />);
    expect(container.firstChild).toHaveClass('h-24');
  });
});
