// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StripedPattern } from './striped-pattern';

describe('Magic UI/StripedPattern (vendored, unmodified)', () => {
  it('renders a decorative svg hidden from assistive technology', () => {
    const { container } = render(<StripedPattern />);
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('fills the rect with its own pattern id', () => {
    const { container } = render(<StripedPattern />);
    const id = container.querySelector('pattern')?.getAttribute('id');
    expect(id).toBeTruthy();
    expect(container.querySelector('rect')?.getAttribute('fill')).toBe(`url(#${id})`);
  });

  it('sizes the pattern tile from width and height', () => {
    const { container } = render(<StripedPattern width={20} height={8} />);
    const pattern = container.querySelector('pattern');
    expect(pattern?.getAttribute('width')).toBe('20');
    expect(pattern?.getAttribute('height')).toBe('8');
  });

  it('slants the stripes by direction', () => {
    const { container, rerender } = render(<StripedPattern direction='left' width={10} height={10} />);
    expect(container.querySelector('line')?.getAttribute('y1')).toBe('10');
    rerender(<StripedPattern direction='right' width={10} height={10} />);
    expect(container.querySelector('line')?.getAttribute('y1')).toBe('0');
  });

  it('gives two instances distinct pattern ids', () => {
    const { container } = render(
      <>
        <StripedPattern />
        <StripedPattern />
      </>,
    );
    const ids = [...container.querySelectorAll('pattern')].map((p) => p.getAttribute('id'));
    expect(new Set(ids).size).toBe(2);
  });
});
