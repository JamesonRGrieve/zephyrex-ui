// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { WavyBackground } from './wavy-background';

// happy-dom has no 2D canvas; stub the canvas boundary (rendering is checked in Storybook).
beforeAll(() => {
  const context = new Proxy({}, { get: () => vi.fn(), set: () => true });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => context as CanvasRenderingContext2D);
});
afterAll(() => {
  vi.restoreAllMocks();
});

describe('Aceternity/WavyBackground (vendored, unmodified)', () => {
  it('renders its content over a wave canvas', () => {
    const { container } = render(
      <WavyBackground className='wv-x'>
        <p>waves</p>
      </WavyBackground>,
    );
    expect(screen.getByText('waves')).toBeInTheDocument();
    expect(container.querySelector('canvas')).not.toBeNull();
  });
});
