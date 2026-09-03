// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnimatedNumber } from './animated-number';

describe('Motion Primitives/AnimatedNumber (vendored, unmodified)', () => {
  it('renders the value (springs jump to target under skipAnimations)', () => {
    render(<AnimatedNumber value={1234} />);
    expect(screen.getByText('1,234')).toBeInTheDocument();
  });
});
