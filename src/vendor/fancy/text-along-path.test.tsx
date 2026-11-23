// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AnimatedPathText from './text-along-path';

describe('Fancy/TextAlongPath (vendored, unmodified)', () => {
  it('draws the path and sets the text along it', () => {
    const { container } = render(<AnimatedPathText path='M0,0 L100,0' pathId='p1' text='travel' />);
    expect(container.querySelector('path#p1')?.getAttribute('d')).toBe('M0,0 L100,0');
    const textPath = container.querySelector('textPath');
    expect(textPath?.getAttribute('href')).toBe('#p1');
    expect(textPath?.textContent).toContain('travel');
  });

  it('runs an SVG startOffset animation in auto mode', () => {
    const { container } = render(<AnimatedPathText path='M0,0 L100,0' text='x' animationType='auto' />);
    expect(container.querySelector('animate')?.getAttribute('attributeName')).toBe('startOffset');
  });

  it('passes the viewBox through', () => {
    const { container } = render(<AnimatedPathText path='M0,0 L10,0' text='x' viewBox='0 0 10 10' />);
    expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 10 10');
  });
});
