// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TextFlippingBoard } from './text-flipping-board';

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

const cells = (container: HTMLElement) => Array.from((container.querySelector('.grid') as HTMLElement).children);

describe('Aceternity/TextFlippingBoard (vendored, unmodified)', () => {
  it('lays out a 22 x 6 board', () => {
    const { container } = render(<TextFlippingBoard className='tfb-x' />);
    expect(container.firstElementChild).toHaveClass('tfb-x');
    expect(cells(container)).toHaveLength(132);
  });

  it('turns colour codes into solid tiles', () => {
    const { container } = render(<TextFlippingBoard rows={['{R}{B}']} />);
    const [red, blue] = cells(container) as HTMLElement[];
    expect(red.style.backgroundColor).toBe('#D32F2F');
    expect(blue.style.backgroundColor).toBe('#1E88E5');
  });

  it('flaps through characters and settles on the target text', () => {
    const { container } = render(<TextFlippingBoard rows={['hi']} duration={0.5} />);
    act(() => {
      vi.advanceTimersByTime(10_000);
    });
    const [h, i] = cells(container);
    expect(h.textContent).toContain('H');
    expect(i.textContent).toContain('I');
  });

  it('centres wrapped text on the board', () => {
    const { container } = render(<TextFlippingBoard text='ok' duration={0.5} />);
    act(() => {
      vi.advanceTimersByTime(10_000);
    });
    // Row 2 (of 0-5) and column 10 (of 0-21) hold the centred two-letter word.
    expect(cells(container)[2 * 22 + 10].textContent).toContain('O');
    expect(cells(container)[2 * 22 + 11].textContent).toContain('K');
  });
});
