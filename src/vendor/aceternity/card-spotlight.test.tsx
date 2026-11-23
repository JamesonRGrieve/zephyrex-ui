// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { CardSpotlight } from './card-spotlight';

// happy-dom has no 2D canvas; stub the canvas boundary (rendering is checked in Storybook).
beforeAll(() => {
  const context = new Proxy({}, { get: () => vi.fn(), set: () => true });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => context as CanvasRenderingContext2D);
});
afterAll(() => {
  vi.restoreAllMocks();
});

describe('Aceternity/CardSpotlight (vendored, unmodified)', () => {
  it('renders its content and survives pointer movement', () => {
    const { container } = render(
      <CardSpotlight className='cs-x'>
        <p>spot</p>
      </CardSpotlight>,
    );
    expect(screen.getByText('spot')).toBeInTheDocument();
    const root = container.querySelector('.cs-x') as HTMLElement;
    expect(() => {
      fireEvent.mouseEnter(root);
      fireEvent.mouseMove(root, { clientX: 5, clientY: 5 });
      fireEvent.mouseLeave(root);
    }).not.toThrow();
  });
});
