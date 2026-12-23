// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedNumber, AnimatedScore } from './animated-number';

// Each digit sits in a clipped holder: a strip with the smaller digits above it and the larger below.
const holders = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('.flex.relative.items-center > div')];
const current = (holder: HTMLElement) =>
  [...holder.querySelectorAll(':scope > div > span')].find((s) => !s.className.includes('absolute'))?.textContent;

describe('Vengeance UI/AnimatedNumber (vendored, unmodified)', () => {
  it('renders one rolling strip per digit', () => {
    const { container } = render(<AnimatedNumber value={42} className='text-5xl' />);
    expect(container.firstElementChild).toHaveClass('flex', 'text-5xl');
    const digits = holders(container);
    expect(digits).toHaveLength(2);
    expect(digits.map(current)).toEqual(['4', '2']);
    // the strip for 4 holds 0-3 above and 5-9 below
    expect(digits[0]?.querySelector('.bottom-full')?.textContent).toBe('0123');
    expect(digits[0]?.querySelector('.top-full')?.textContent).toBe('56789');
  });

  it('shows a leading sign as text instead of a strip', () => {
    const { container } = render(<AnimatedNumber value={-7} />);
    const [sign, seven] = holders(container) as [HTMLElement, HTMLElement];
    expect(sign.textContent).toBe('-');
    expect(sign.querySelector('.top-full')).toBeNull();
    expect(current(seven)).toBe('7');
  });

  it('rolls to a new value', async () => {
    const { container, rerender } = render(<AnimatedNumber value={15} />);
    rerender(<AnimatedNumber value={18} />);
    await waitFor(() => expect(holders(container).map(current)).toEqual(['1', '8']));
  });
});

describe('Vengeance UI/AnimatedScore (vendored, unmodified)', () => {
  it('renders the score digit by digit and swaps digits when it changes', async () => {
    const { container, rerender } = render(<AnimatedScore value={120} className='bg-black' />);
    expect(container.firstElementChild).toHaveClass('bg-black');
    expect(container.textContent).toBe('120');
    rerender(<AnimatedScore value={95} />);
    await waitFor(() => expect(container.textContent).toBe('95'));
  });
});
