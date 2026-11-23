// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { BackgroundRippleEffect } from './background-ripple-effect';

describe('Aceternity/BackgroundRippleEffect (vendored, unmodified)', () => {
  const grid = (container: HTMLElement): HTMLElement =>
    [...container.querySelectorAll<HTMLElement>('div')].find((d) => d.style.gridTemplateColumns !== '') as HTMLElement;

  it('lays out rows x cols cells of the given size', () => {
    const { container } = render(<BackgroundRippleEffect rows={3} cols={4} cellSize={10} />);
    const g = grid(container);
    expect(g.style.gridTemplateColumns).toBe('repeat(4, 10px)');
    expect(g.style.gridTemplateRows).toBe('repeat(3, 10px)');
    expect(g.children).toHaveLength(12);
  });

  it('ripples from a clicked cell without throwing', () => {
    const { container } = render(<BackgroundRippleEffect rows={2} cols={2} cellSize={10} />);
    expect(() => fireEvent.click(grid(container).children[1] as HTMLElement)).not.toThrow();
  });
});
