// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ParallaxScrollSecond } from './parallax-scroll-2';
import { sampleImage } from './samples.fixture';

describe('Aceternity/ParallaxScroll2 (vendored, unmodified)', () => {
  it('renders every image across its columns', () => {
    render(<ParallaxScrollSecond images={[0, 1, 2, 3, 4, 5].map((i) => sampleImage(i))} />);
    expect(screen.getAllByRole('img')).toHaveLength(6);
  });
});
