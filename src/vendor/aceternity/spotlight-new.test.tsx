// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { Spotlight } from './spotlight-new';

describe('Aceternity/SpotlightNew (vendored, unmodified)', () => {
  it('renders its animated beams', () => {
    const { container } = render(<Spotlight />);
    expect(container.querySelectorAll('div').length).toBeGreaterThan(2);
  });
});
