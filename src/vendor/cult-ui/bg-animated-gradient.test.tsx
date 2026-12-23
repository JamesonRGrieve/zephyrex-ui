// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MemoGradient, { GradientAnimation } from './bg-animated-gradient';

const GRADIENTS = [
  { centerX: 10, centerY: 20, stops: [{ color: 'red', position: 0 }, { color: 'blue', position: 100 }] },
  { centerX: 90, centerY: 80, stops: [{ color: 'green', position: 0 }] },
];

describe('Cult UI/GradientAnimation (vendored, unmodified)', () => {
  it('fills its container and keeps a custom class', () => {
    const { container } = render(<GradientAnimation gradients={GRADIENTS} animationDuration={2} className='mix' />);
    const layer = container.firstElementChild as HTMLElement;
    expect(layer).toHaveClass('absolute', 'inset-0', 'mix');
  });

  it('animates through the radial gradients it is given', async () => {
    const { container } = render(<GradientAnimation gradients={GRADIENTS} animationDuration={2} />);
    const layer = container.firstElementChild as HTMLElement;
    await new Promise((resolve) => {
      setTimeout(resolve, 50);
    });
    expect(layer.style.background).toContain('radial-gradient');
  });

  it('exports a memoised default', () => {
    const { container } = render(<MemoGradient gradients={GRADIENTS} animationDuration={1} />);
    expect(container.firstElementChild).toHaveClass('h-full', 'w-full');
  });
});
