// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PixelTrail from './pixel-trail';

describe('Fancy/PixelTrail (vendored, unmodified)', () => {
  it('renders a positioned grid container with the className', () => {
    const { container } = render(<PixelTrail pixelSize={20} className='trail-x' />);
    expect(container.firstElementChild).toHaveClass('trail-x');
  });

  it('unmounts cleanly', () => {
    const { unmount } = render(<PixelTrail pixelSize={20} />);
    expect(() => unmount()).not.toThrow();
  });
});
