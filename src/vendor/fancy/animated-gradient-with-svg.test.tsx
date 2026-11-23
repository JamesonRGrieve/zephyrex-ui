// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AnimatedGradient from './animated-gradient-with-svg';

describe('Fancy/AnimatedGradient (vendored, unmodified)', () => {
  it('draws one blurred circle per colour', () => {
    const { container } = render(<AnimatedGradient colors={['#111111', '#222222', '#333333']} />);
    const fills = [...container.querySelectorAll('circle')].map((c) => c.getAttribute('fill'));
    expect(fills).toEqual(['#111111', '#222222', '#333333']);
  });

  it('fills its positioned parent', () => {
    const { container } = render(<AnimatedGradient colors={['#111111']} />);
    expect(container.firstElementChild).toHaveClass('absolute', 'inset-0');
  });
});
