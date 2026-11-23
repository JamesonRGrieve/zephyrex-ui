// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { GlowingStarsBackgroundCard, GlowingStarsDescription, GlowingStarsTitle } from './glowing-stars';

describe('Aceternity/GlowingStars (vendored, unmodified)', () => {
  it('renders title and description over the star field', () => {
    render(
      <GlowingStarsBackgroundCard>
        <GlowingStarsTitle>Stars</GlowingStarsTitle>
        <GlowingStarsDescription>twinkle</GlowingStarsDescription>
      </GlowingStarsBackgroundCard>,
    );
    expect(screen.getByRole('heading', { name: 'Stars' })).toBeInTheDocument();
    expect(screen.getByText('twinkle')).toBeInTheDocument();
  });
});
