// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScrollArea, ScrollBar } from './scroll-area';

describe('shadcn/ScrollArea (vendored, unmodified)', () => {
  it('renders its content inside the scroll viewport', () => {
    render(
      <ScrollArea>
        <p>scrolled content</p>
      </ScrollArea>,
    );
    expect(screen.getByText('scrolled content').closest('[data-radix-scroll-area-viewport]')).not.toBeNull();
  });

  it('merges a className onto the root', () => {
    const { container } = render(
      <ScrollArea className='area-x'>
        <p>x</p>
      </ScrollArea>,
    );
    expect(container.firstElementChild).toHaveClass('relative', 'overflow-hidden', 'area-x');
  });

  it('shows an always-on vertical scrollbar', () => {
    const { container } = render(
      <ScrollArea type='always'>
        <p>x</p>
      </ScrollArea>,
    );
    expect(container.querySelector('[data-orientation="vertical"]')).toHaveClass('w-2.5');
  });

  it('styles a horizontal scrollbar for its orientation', () => {
    const { container } = render(
      <ScrollArea type='always'>
        <p>x</p>
        <ScrollBar orientation='horizontal' />
      </ScrollArea>,
    );
    expect(container.querySelector('[data-orientation="horizontal"]')).toHaveClass('h-2.5', 'flex-col');
  });
});
