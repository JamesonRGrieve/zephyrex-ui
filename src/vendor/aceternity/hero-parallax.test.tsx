// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroParallax } from './hero-parallax';
import { sampleImage } from './samples.fixture';

describe('Aceternity/HeroParallax (vendored, unmodified)', () => {
  it('renders a linked card per product', () => {
    render(<HeroParallax products={[0, 1, 2, 3, 4, 5].map((i) => ({ title: `P${i}`, link: `/p${i}`, thumbnail: sampleImage(i) }))} />);
    expect(screen.getAllByRole('link').length).toBeGreaterThanOrEqual(5);
    expect(screen.getAllByRole('img').length).toBeGreaterThanOrEqual(5);
  });
});
