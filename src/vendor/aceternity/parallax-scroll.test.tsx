// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ParallaxScroll } from './parallax-scroll';
import { sampleImage } from './samples.fixture';

describe('Aceternity/ParallaxScroll (vendored, unmodified)', () => {
  it('renders every image across its columns', () => {
    render(<ParallaxScroll images={[0, 1, 2, 3, 4, 5].map((i) => sampleImage(i))} className='ps-x' />);
    expect(screen.getAllByRole('img')).toHaveLength(6);
    expect(document.querySelector('.ps-x')).not.toBeNull();
  });
});
