// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BottomBlur, EdgeBlur, TopBlur } from './edge-blur';

const layers = (root: HTMLElement) => [...root.children].map((layer) => (layer as HTMLElement).style.backdropFilter);

describe('Cult UI/EdgeBlur (vendored, unmodified)', () => {
  it('stacks five blur layers at the bottom by default', () => {
    const { container } = render(<EdgeBlur />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('bottom-0');
    expect(root.style.height).toBe('75px');
    expect(layers(root)).toEqual(['blur(1px)', 'blur(2px)', 'blur(3px)', 'blur(6px)', 'blur(12px)']);
    expect((root.firstElementChild as HTMLElement).style.maskImage).toContain('to top');
  });

  it('pins to the top with a custom height', () => {
    const { container } = render(<EdgeBlur position='top' height={40} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('top-0');
    expect(root.style.height).toBe('40px');
    expect((root.firstElementChild as HTMLElement).style.maskImage).toContain('to bottom');
  });

  it('offers TopBlur and BottomBlur shorthands', () => {
    const top = render(<TopBlur height={10} />).container.firstElementChild as HTMLElement;
    expect(top).toHaveClass('top-0');
    expect(top.style.height).toBe('10px');
    const bottom = render(<BottomBlur />).container.firstElementChild as HTMLElement;
    expect(bottom).toHaveClass('bottom-0');
  });
});
