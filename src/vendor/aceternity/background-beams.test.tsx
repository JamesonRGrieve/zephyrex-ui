// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { BackgroundBeams } from './background-beams';

describe('Aceternity/BackgroundBeams (vendored, unmodified)', () => {
  it('draws its beams as svg paths', () => {
    const { container } = render(<BackgroundBeams className='bb-x' />);
    expect(container.querySelectorAll('path').length).toBeGreaterThan(10);
    expect(container.querySelector('.bb-x')).not.toBeNull();
  });
});
