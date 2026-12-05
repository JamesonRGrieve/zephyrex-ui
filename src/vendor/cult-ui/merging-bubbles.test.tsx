// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MergingBubbles, NextLogo, VercelLogo } from './merging-bubbles';

describe('Cult UI/MergingBubbles (vendored, unmodified)', () => {
  it('draws the merged bubbles at medium size with a centred plus', () => {
    const { container } = render(<MergingBubbles className='mx-auto' />);
    const svg = screen.getByTitle('Outer glow/shadow').closest('svg') as SVGSVGElement;
    expect(svg).toHaveAttribute('width', '280');
    expect(svg).toHaveAttribute('height', '124');
    expect(svg.querySelectorAll('path')).toHaveLength(3);
    const plus = screen.getByText('+');
    expect(plus.style.fontSize).toBe('22px');
    expect(plus.style.left).toBe(`${((176 + 24) / 400) * 280 - 11}px`);
    expect(container.firstElementChild).toHaveClass('mx-auto');
  });

  it('places start and end icons over the two circles', () => {
    render(<MergingBubbles size='lg' startIcon={<NextLogo />} endIcon={<VercelLogo />} showPlus={false} />);
    expect(screen.queryByText('+')).toBeNull();
    const start = screen.getByTitle('Next Logo').closest('svg')?.parentElement as HTMLElement;
    const end = screen.getByTitle('Vercel Logo').closest('svg')?.parentElement as HTMLElement;
    expect(start.style.width).toBe('64px');
    expect(start.style.left).toBe('80px');
    expect(end.style.left).toBe('256px');
  });

  it('gives each Next logo its own gradient ids', () => {
    const { container } = render(
      <>
        <NextLogo className='a' />
        <NextLogo />
      </>,
    );
    const ids = [...container.querySelectorAll('linearGradient')].map((g) => g.id);
    expect(new Set(ids).size).toBe(4);
    expect(container.querySelector('svg')).toHaveClass('a', 'text-current');
  });
});
