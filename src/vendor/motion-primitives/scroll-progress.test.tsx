// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScrollProgress } from './scroll-progress';

describe('Motion Primitives/ScrollProgress (vendored, unmodified)', () => {
  it('renders a left-origin progress bar', () => {
    const { container } = render(<ScrollProgress />);
    const bar = container.firstChild as HTMLElement;
    expect(bar).toHaveClass('origin-left', 'h-1');
  });

  it('merges a custom className', () => {
    const { container } = render(<ScrollProgress className='bg-primary' />);
    expect(container.firstChild).toHaveClass('bg-primary', 'origin-left');
  });

  it('spans the top edge of its container', () => {
    const { container } = render(<ScrollProgress />);
    expect(container.firstChild).toHaveClass('inset-x-0', 'top-0');
  });
});
