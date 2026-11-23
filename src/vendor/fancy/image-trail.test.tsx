// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ImageTrail, { ImageTrailItem } from './image-trail';

describe('Fancy/ImageTrail (vendored, unmodified)', () => {
  it('repeats its children to build the trail pool', () => {
    const { container } = render(
      <ImageTrail repeatChildren={3} className='trail-x'>
        <ImageTrailItem>
          <span className='dot' />
        </ImageTrailItem>
      </ImageTrail>,
    );
    expect(container.querySelector('.trail-x')).not.toBeNull();
    expect(container.querySelectorAll('.dot')).toHaveLength(3);
  });

  it('follows the pointer without throwing', () => {
    const { container } = render(
      <ImageTrail>
        <ImageTrailItem>
          <span />
        </ImageTrailItem>
      </ImageTrail>,
    );
    expect(() => fireEvent.mouseMove(container.firstElementChild as HTMLElement, { clientX: 200, clientY: 200 })).not.toThrow();
  });
});
