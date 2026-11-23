// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PixelateSvgFilter from './pixelate-svg-filter';

describe('Fancy/PixelateSvgFilter (vendored, unmodified)', () => {
  it('defines a pixelate filter under the given id', () => {
    const { container } = render(<PixelateSvgFilter id='pix' size={8} />);
    expect(container.querySelector('filter#pix')).not.toBeNull();
  });

  it('adds extra layers when crossLayers is set', () => {
    const plain = render(<PixelateSvgFilter id='a' />).container.querySelectorAll('filter *').length;
    const crossed = render(<PixelateSvgFilter id='b' crossLayers />).container.querySelectorAll('filter *').length;
    expect(crossed).toBeGreaterThan(plain);
  });
});
