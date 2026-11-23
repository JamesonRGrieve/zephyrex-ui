// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScrollProgress } from './scroll-progress';

describe('Magic UI/ScrollProgress (vendored, unmodified)', () => {
  it('renders a fixed bar pinned to the top of the viewport', () => {
    const { container } = render(<ScrollProgress />);
    const bar = container.firstElementChild as HTMLElement;
    expect(bar).toHaveClass('fixed', 'top-0', 'origin-left');
  });

  it('merges a custom className', () => {
    const { container } = render(<ScrollProgress className='h-1' />);
    expect(container.firstElementChild).toHaveClass('h-1');
  });

  it('forwards the ref to the bar element', () => {
    let node: HTMLDivElement | null = null;
    render(
      <ScrollProgress
        ref={(el) => {
          node = el;
        }}
      />,
    );
    expect(node).toBeInstanceOf(HTMLDivElement);
  });

  it('forwards arbitrary props', () => {
    const { getByTestId } = render(<ScrollProgress data-testid='sp' />);
    expect(getByTestId('sp')).toBeInTheDocument();
  });
});
