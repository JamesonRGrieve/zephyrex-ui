// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MarqueeAlongSvgPath from './marquee-along-svg-path';

describe('Fancy/MarqueeAlongSvgPath (vendored, unmodified)', () => {
  it('repeats its children along the path, exposing only the first copy', () => {
    const { container } = render(
      <MarqueeAlongSvgPath path='M0,0 L100,0' repeat={2}>
        <span>item</span>
      </MarqueeAlongSvgPath>,
    );
    expect(container.querySelector('path')?.getAttribute('d')).toBe('M0,0 L100,0');
    expect(screen.getAllByText('item')).toHaveLength(2);
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThanOrEqual(1);
  });
});
