// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InfiniteSlider } from './infinite-slider';

describe('Motion Primitives/InfiniteSlider (vendored, unmodified)', () => {
  it('duplicates its children to create a seamless loop', () => {
    render(
      <InfiniteSlider>
        <span>Logo A</span>
        <span>Logo B</span>
      </InfiniteSlider>,
    );
    expect(screen.getAllByText('Logo A')).toHaveLength(2);
    expect(screen.getAllByText('Logo B')).toHaveLength(2);
  });

  it('clips overflow on the outer wrapper', () => {
    const { container } = render(
      <InfiniteSlider>
        <span>Item</span>
      </InfiniteSlider>,
    );
    expect(container.firstChild).toHaveClass('overflow-hidden');
  });

  it('applies the configured gap to the moving track', () => {
    const { container } = render(
      <InfiniteSlider gap={32}>
        <span>Item</span>
      </InfiniteSlider>,
    );
    const track = container.querySelector('.w-max') as HTMLElement;
    expect(track).toBeTruthy();
    expect(track.style.gap).toBe('32px');
  });
});
