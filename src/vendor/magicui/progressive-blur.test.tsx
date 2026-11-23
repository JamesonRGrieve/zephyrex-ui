// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressiveBlur } from './progressive-blur';

const root = (container: HTMLElement): HTMLElement => container.firstElementChild as HTMLElement;

describe('Magic UI/ProgressiveBlur (vendored, unmodified)', () => {
  it('renders one blur layer per blur level', () => {
    const { container } = render(<ProgressiveBlur blurLevels={[1, 2, 3, 4, 5]} />);
    expect(root(container).children).toHaveLength(5);
  });

  it('steps the backdrop blur through the levels', () => {
    const { container } = render(<ProgressiveBlur blurLevels={[1, 2, 4]} />);
    const blurs = [...root(container).children].map((el) => (el as HTMLElement).style.backdropFilter);
    expect(blurs).toEqual(['blur(1px)', 'blur(2px)', 'blur(4px)']);
  });

  it('anchors to the bottom by default with the given height', () => {
    const { container } = render(<ProgressiveBlur height='40%' />);
    expect(root(container)).toHaveClass('bottom-0', 'pointer-events-none');
    expect(root(container).style.height).toBe('40%');
  });

  it('anchors to the top, or fills the box for both', () => {
    const { container, rerender } = render(<ProgressiveBlur position='top' />);
    expect(root(container)).toHaveClass('top-0');
    rerender(<ProgressiveBlur position='both' height='10%' />);
    expect(root(container)).toHaveClass('inset-y-0');
    expect(root(container).style.height).toBe('100%');
  });
});
