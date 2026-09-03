// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextShimmer } from './text-shimmer';

describe('Motion Primitives/TextShimmer (vendored, unmodified)', () => {
  it('renders its text', () => {
    render(<TextShimmer>Shine</TextShimmer>);
    expect(screen.getByText('Shine')).toBeInTheDocument();
  });
});
