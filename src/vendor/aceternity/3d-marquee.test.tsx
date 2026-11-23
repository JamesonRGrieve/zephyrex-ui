// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ThreeDMarquee } from './3d-marquee';
import { sampleImage } from './samples.fixture';

describe('Aceternity/ThreeDMarquee (vendored, unmodified)', () => {
  it('renders every image on the tilted grid', () => {
    const images = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => sampleImage(i));
    const { container } = render(<ThreeDMarquee images={images} className='mq-x' />);
    expect(container.querySelectorAll('img')).toHaveLength(8);
    expect(container.querySelector('.mq-x')).not.toBeNull();
  });
});
