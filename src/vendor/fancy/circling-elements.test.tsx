// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CirclingElements from './circling-elements';

describe('Fancy/CirclingElements (vendored, unmodified)', () => {
  it('renders every child on the circle', () => {
    render(
      <CirclingElements radius={50}>
        <span>a</span>
        <span>b</span>
        <span>c</span>
      </CirclingElements>,
    );
    for (const t of ['a', 'b', 'c']) {
      expect(screen.getByText(t)).toBeInTheDocument();
    }
  });

  it('merges a className onto the root', () => {
    const { container } = render(
      <CirclingElements className='circ-x'>
        <span>a</span>
      </CirclingElements>,
    );
    expect(container.firstElementChild).toHaveClass('circ-x');
  });
});
